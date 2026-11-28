"use client";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useStore } from "@/store/store";
import axios from "axios";
import {  useRouter } from "next/navigation";
import { useState } from "react";
import qs from "query-string";

export function DeleteChannelModal() {
	const router = useRouter();
	const type = useStore.use.type();
	const isOpen = useStore.use.isOpen();
	const onOpen = useStore.use.onOpen();
	const onClose = useStore.use.onClose();
	const data = useStore.use.data();
	const isModelOpen = isOpen && type === "deleteChannel";
	const [isLoading, setIsLoading] = useState(false);

	const handleDeleteServer = async () => {
		try {
			setIsLoading(true);
			const url = qs.stringifyUrl({
				url: `/api/channels/${data?.channel?.id}`,
				query: { serverId: data?.server?.id},
			});
			await axios.delete(url);
			onClose();
			router.refresh();
			router.push(`/servers/${data?.server?.id}`);
		} catch (error: any) {
			console.log(error, "LEAVE SERVER ERROR");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Dialog open={isModelOpen} onOpenChange={onClose}>
			<DialogContent aria-describedby={undefined} className="p-0">
				<DialogHeader className="pb-1 pl-5 pr-12 pt-5">
					<DialogTitle className="text-lg font-semibold tracking-tight">Delete Channel</DialogTitle>
					<DialogDescription className="text-muted-foreground">
						Are you sure you want to Delete{" "}
						<span className="text-primary font-semibold">#{data?.channel?.name}</span> Channel ?
					</DialogDescription>
				</DialogHeader>
				<DialogFooter className="px-6 py-4 border-t bg-secondary">
					<div className="flex items-center justify-between w-full">
						<Button disabled={isLoading} onClick={onClose} variant="ghost">
							Cancel
						</Button>
						<Button disabled={isLoading} onClick={handleDeleteServer} variant="primary">
							Confirm
						</Button>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
