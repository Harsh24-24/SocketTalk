const { createServer } = require("node:http");
const { createHmac, timingSafeEqual } = require("node:crypto");
const { verifyToken } = require("@clerk/nextjs/server");
const { PrismaClient } = require("@prisma/client");
const { Server } = require("socket.io");

const secret = process.env.CLERK_SECRET_KEY;
if (!secret) throw new Error("CLERK_SECRET_KEY is required");

const origins = (process.env.SOCKET_APP_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000").split(",").map(origin => origin.trim());
const prisma = new PrismaClient();
const server = createServer(async (req, res) => {
	if (req.method !== "POST" || req.url !== "/publish") {
		res.writeHead(404).end();
		return;
	}

	try {
		const chunks = [];
		let size = 0;
		for await (const chunk of req) {
			size += chunk.length;
			if (size > 1024 * 1024) {
				res.writeHead(413).end();
				return;
			}
			chunks.push(chunk);
		}
		const body = Buffer.concat(chunks);
		const expected = createHmac("sha256", secret).update(body).digest();
		const signature = Buffer.from(String(req.headers["x-chat-signature"] ?? ""), "hex");
		if (signature.length !== expected.length || !timingSafeEqual(signature, expected)) {
			res.writeHead(401).end();
			return;
		}

		const { kind, chatId, action, message } = JSON.parse(body.toString());
		let userIds;
		if (kind === "channel") {
			const members = await prisma.member.findMany({
				where: { server: { channels: { some: { id: chatId } } } },
				select: { profile: { select: { userId: true } } },
			});
			userIds = members.map(member => member.profile.userId);
		} else {
			const member = { select: { id: true, serverId: true, profileId: true, profile: { select: { userId: true, name: true } } } };
			const conversation = await prisma.conversation.findUnique({
				where: { id: chatId },
				select: { memberOne: member, memberTwo: member },
			});
			if (action === "call") {
				const members = conversation ? [conversation.memberOne, conversation.memberTwo] : [];
				const caller = members.find(member => member.profileId === message);
				const recipient = members.find(member => member.profileId !== message);
				if (!caller || !recipient || caller.serverId !== recipient.serverId) {
					res.writeHead(403).end();
					return;
				}
				io.to(`user:${recipient.profile.userId}`).emit("call:incoming", {
					callerName: caller.profile.name,
					serverId: caller.serverId,
					memberId: caller.id,
				});
				res.writeHead(204).end();
				return;
			}
			userIds = conversation ? [conversation.memberOne.profile.userId, conversation.memberTwo.profile.userId] : [];
		}

		if (userIds.length) {
			io.to(userIds.map(id => `user:${id}`)).emit(`chat:${chatId}/messages${action === "update" ? ":update" : ""}`, message);
		}
		res.writeHead(204).end();
	} catch (error) {
		console.error("Chat broadcast failed", error.message);
		res.writeHead(500).end();
	}
});

const io = new Server(server, {
	transports: ["websocket"],
	allowRequest: (req, callback) => callback(null, origins.includes(req.headers.origin)),
});

io.use(async (socket, next) => {
	try {
		const { sub } = await verifyToken(socket.handshake.auth.token, {
			secretKey: secret,
			authorizedParties: origins,
		});
		socket.data.userId = sub;
		next();
	} catch {
		next(new Error("Unauthorized"));
	}
});

io.on("connection", socket => {
	socket.join(`user:${socket.data.userId}`);
});

const port = Number(process.env.SOCKET_PORT || 8000);
server.listen(port, "127.0.0.1", () => console.log(`Chat WebSocket server listening on 127.0.0.1:${port}`));
