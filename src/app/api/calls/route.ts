import { publishChatMessage } from "@/lib/publish-chat-message";
import { getCurrentProfile } from "@/lib/query";

export async function POST(request: Request) {
	const profile = await getCurrentProfile();
	if (!profile) return new Response(null, { status: 403 });

	const body = await request.json().catch(() => null);
	if (typeof body?.conversationId !== "string" || !body.conversationId) {
		return new Response(null, { status: 400 });
	}

	try {
		await publishChatMessage("conversation", body.conversationId, "call", profile.id);
		return new Response(null, { status: 204 });
	} catch {
		return new Response(null, { status: 502 });
	}
}
