import { useSocket } from "@/contexts/socket-provider";
import { Member, Message, Profile } from "@prisma/client";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

type ChatSocketProps = {
	addKey: string;
	updateKey: string;
	queryKey: string;
};

type MessageWithMemberWithProfile = Message & { member: Member & { profile: Profile } };

export const useChatSocket = ({ addKey, updateKey, queryKey }: ChatSocketProps) => {

	const { socket } = useSocket();
	const queryClient = useQueryClient();

	useEffect(() => {
		if (!socket) return;
		const onUpdate = (message: MessageWithMemberWithProfile) => {
			queryClient.setQueryData([queryKey], (oldData: any) => {
				if (!oldData || !oldData.pages || oldData.pages.length === 0) return oldData;
				const newData = oldData.pages.map((page: any) => {
					return {
						...page,
						items: page.items.map((item: MessageWithMemberWithProfile) => {
							if (item.id === message.id) return message;
							return item;
						}),
					};
				});
				return { ...oldData, pages: newData };
			});
		};
		const onAdd = (message: MessageWithMemberWithProfile) => {
			queryClient.setQueryData([queryKey], (oldData: any) => {
				if (!oldData?.pages?.length) return oldData;
				if (oldData.pages.some((page: { items: MessageWithMemberWithProfile[] }) =>
					page.items.some(item => item.id === message.id)
				)) return oldData;
				const newData = [...oldData.pages];
				newData[0] = {
					...newData[0],
					items: [message, ...newData[0].items],
				};
				return { ...oldData, pages: newData };
			});
		};
		const onConnect = () => {
			void queryClient.invalidateQueries({ queryKey: [queryKey], exact: true });
		};
		socket.on(updateKey, onUpdate);
		socket.on(addKey, onAdd);
		socket.on("connect", onConnect);
		return () => {
			socket.off(updateKey, onUpdate);
			socket.off(addKey, onAdd);
			socket.off("connect", onConnect);
		};
	}, [socket, updateKey, addKey, queryClient, queryKey]);

	return {
		socket,
	};
};
