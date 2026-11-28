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
import { useRouter } from "next/navigation";
import { useState } from "react";
import qs from "query-string";

export function DeleteMessageModal() {
	const router = useRouter();
	const type = useStore.use.type();
	const isOpen = useStore.use.isOpen();
	const onClose = useStore.use.onClose();
	const data = useStore.use.data();
	const isModelOpen = isOpen && type === "deleteMessage";
	const [isLoading, setIsLoading] = useState(false);

	const handleDeleteServer = async () => {
		try {
			setIsLoading(true);
			const url = qs.stringifyUrl({
				url: data?.apiUrl || "",
				query: data?.query,
			});
			await axios.delete(url);
			onClose();
			router.refresh();
		} catch (error: any) {
			console.log(error, "DELETE MESSAGE ERROR");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Dialog open={isModelOpen} onOpenChange={onClose}>
			<DialogContent aria-describedby={undefined} className="p-0">
				<DialogHeader className="pb-1 pl-5 pr-12 pt-5">
					<DialogTitle className="text-lg font-semibold tracking-tight">Delete Message</DialogTitle>
					<DialogDescription className="text-muted-foreground">
						The Message will be permanently deleted !!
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
