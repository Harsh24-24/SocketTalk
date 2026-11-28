"use client";

import { ChatItem } from "@/components/chat/chat-item";
import { ChatWelcome } from "@/components/chat/chat-welcome";
import { useChatQuery } from "@/hooks/use-chat-query";
import { useChatScroll } from "@/hooks/use-chat-scroll";
import { useChatSocket } from "@/hooks/use-chat-socket";
import { MessagesWithMemberWithProfile } from "@/types/server";
import { Member } from "@prisma/client";
import { format, isSameDay } from "date-fns";
import { Loader2, ServerCrash } from "lucide-react";
import { ElementRef, Fragment, useRef } from "react";

const DATE_FORMAT = "d MMM yyyy, HH:mm";

interface ChatMessagesProps {
	name: string;
	member: Member;
	chatId: string;
	apiUrl: string;
	socketUrl: string;
	socketQuery: Record<string, string>;
	paramKey: "channelId" | "conversationId";
	paramValue: string;
	type: "channel" | "conversation";
}

export function ChatMessages({
	name,
	member,
	chatId,
	apiUrl,
	socketUrl,
	socketQuery,
	paramKey,
	paramValue,
	type,
}: ChatMessagesProps) {
	const queryKey = `chat:${chatId}`;
	const addKey = `chat:${chatId}/messages`;
	const updateKey = `chat:${chatId}/messages:update`;
	const chatRef = useRef<ElementRef<"div">>(null);
	const bottomRef = useRef<ElementRef<"div">>(null);

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useChatQuery({
		apiUrl,
		paramKey,
		paramValue,
		queryKey: `chat:${chatId}`,
	});

	const latestMessageId = data?.pages?.[0]?.items?.[0]?.id;

	useChatSocket({ queryKey, addKey, updateKey });

	useChatScroll({
		chatRef,
		bottomRef,
		loadMore: fetchNextPage,
		shouldLoadMore: !isFetchingNextPage && !!hasNextPage,
		latestMessageId: latestMessageId,
	});


	if (status === "pending") {
		return (
			<div role="status" className="flex-1 justify-center flex flex-col items-center">
				<Loader2 className="h-7 w-7 text-zinc-500 animate-spin my-4" />
				<p className="text-xs text-muted-foreground">Loading messages...</p>
			</div>
		);
	}
	if (status === "error") {
		return (
			<div role="status" className="flex-1 justify-center flex flex-col items-center">
				<ServerCrash className="h-7 w-7 text-zinc-500  my-4" />
				<p className="text-xs text-muted-foreground">Failed to load messages.</p>
			</div>
		);
	}
	return (
		<div ref={chatRef} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain py-4">
			{!hasNextPage && <div className="flex-1" />}
			{!hasNextPage && <ChatWelcome type={type} name={name} />}
			{hasNextPage && (
				<div className="flex justify-center">
					{isFetchingNextPage ? (
						<Loader2 className="h-6 w-6 text-zinc-500 animate-spin my-4" />
					) : (
						<button
							onClick={() => fetchNextPage()}
							className="my-4 rounded-md border px-3 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
						>
							Load previous messages
						</button>
					)}
				</div>
			)}
			<div className="mx-auto mt-auto flex w-full max-w-5xl flex-col-reverse px-2 sm:px-4">
				{data?.pages?.map((group, index) => (
					<Fragment key={index}>
						{group.items.map((message: MessagesWithMemberWithProfile, messageIndex: number) => {
							const olderMessage = group.items[messageIndex + 1] ?? data.pages[index + 1]?.items[0];
							const date = new Date(message.createdAt);
							return (
								<Fragment key={message.id}>
									<ChatItem
										id={message.id}
										currentMember={member}
										member={message.member}
										isUpdated={message.updatedAt !== message.createdAt}
										content={message.content}
										fileUrl={message.fileUrl}
										deleted={message.deleted}
										timestamp={format(date, DATE_FORMAT)}
										socketUrl={socketUrl}
										socketQuery={socketQuery}
									/>
									{(!olderMessage || !isSameDay(date, new Date(olderMessage.createdAt))) && (
										<div className="my-3 flex items-center gap-3 px-3 text-[11px] font-medium text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
											<time dateTime={format(date, "yyyy-MM-dd")}>{format(date, "d MMMM yyyy")}</time>
										</div>
									)}
								</Fragment>
							);
						})}
					</Fragment>
				))}
			</div>
			<div ref={bottomRef}></div>
		</div>
	);
}
