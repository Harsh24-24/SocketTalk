import { createHmac } from "node:crypto";

export async function publishChatMessage(
	kind: "channel" | "conversation",
	chatId: string,
	action: "add" | "update" | "call",
	message: unknown,
) {
	try {
		const body = JSON.stringify({ kind, chatId, action, message });
		const signature = createHmac("sha256", process.env.CLERK_SECRET_KEY!).update(body).digest("hex");
		const response = await fetch(`http://127.0.0.1:${process.env.SOCKET_PORT || 8000}/publish`, {
			method: "POST",
			headers: { "x-chat-signature": signature, "content-type": "application/json" },
			body,
			signal: AbortSignal.timeout(5000),
		});
		if (!response.ok) throw new Error(`Chat server returned ${response.status}`);
	} catch (error) {
		if (action === "call") throw error;
		console.error("Could not broadcast saved chat message", error);
	}
}
