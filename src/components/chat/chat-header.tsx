import { ChatVideoButton } from "@/components/chat/chat-video-button";
import { MobileToggle } from "@/components/mobile-toggle";
import { SocketIndicator } from "@/components/socket-indicator";
import { UserAvatar } from "@/components/user/user-avatar";
import { Hash } from "lucide-react";
interface ChatHeaderProps {
	name: string;
	type: "conversation" | "channel";
	imageUrl?: string;
	serverId: string;
	conversationId?: string;
}

export function ChatHeader({ name, type, imageUrl, serverId, conversationId }: ChatHeaderProps) {
	return (
		<div className="flex min-h-14 shrink-0 items-center gap-2 border-b bg-secondary/40 px-3 sm:px-5">
			<MobileToggle serverId={serverId} />
			{type === "channel" && <Hash className="w-5 h-5 text-zinc-500 dark:text-zinc-400 mr-2" />}
			{type === "conversation" && <UserAvatar src={imageUrl} className="h-8 w-8 md:h-8 md:w-8 mr-2" />}
			<p className="min-w-0 truncate text-sm font-semibold text-foreground">{name}</p>
			<div className="ml-auto flex shrink-0 items-center gap-2">
				{conversationId && <ChatVideoButton conversationId={conversationId} />}
				<SocketIndicator />
			</div>
		</div>
	);
}
