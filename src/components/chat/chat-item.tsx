"use client";

import { ActionTooltip } from "@/components/ui/action-tooltip";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/components/user/user-avatar";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Member, MemberRole, Profile } from "@prisma/client";
import axios from "axios";
import { Edit, FileText, ShieldAlert, ShieldCheck, Trash } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import qs from "query-string";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

interface ChatItemProps {
	id: string;
	content: string;
	member: Member & { profile: Profile };
	timestamp: string;
	fileUrl: string | null;
	deleted: boolean;
	currentMember: Member;
	isUpdated: boolean;
	socketUrl: string;
	socketQuery: Record<string, string>;
}

const roleIconMap = {
	GUEST: null,
	ADMIN: <ShieldAlert className="w-4 h-4 ml-2 text-rose-500" />,
	MODERATOR: <ShieldCheck className="w-4 ml-2 h-4 text-indigo-500" />,
};

const formSchema = z.object({
	content: z.string().min(1),
});

export function ChatItem({
	id,
	content,
	member,
	timestamp,
	fileUrl,
	deleted,
	currentMember,
	isUpdated,
	socketUrl,
	socketQuery,
}: ChatItemProps) {
	const [isEditing, setIsEditing] = useState(false);
	const onOpen = useStore.use.onOpen();
	const router = useRouter();
	const params = useParams();

	const isAdmin = currentMember.role === MemberRole.ADMIN;
	const isModerator = currentMember.role === MemberRole.MODERATOR;
	const isOwner = currentMember.id === member.id;
	const canDeleteMessage = !deleted && (isAdmin || isModerator || isOwner);
	const canEditMessage = !deleted && isOwner && !fileUrl;
	const isPDF = fileUrl?.endsWith(".pdf") && fileUrl;
	const isImage = fileUrl && !isPDF;

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			content: content,
		},
	});

	useEffect(() => {
		form.reset({
			content: content,
		});
	}, [content, form]);

	useEffect(() => {
		const handleKeyDown = (event: any) => {
			if (event.key === "Escape" || event.keyCode === 27) {
				setIsEditing(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);

	const isLoading = form.formState.isSubmitting;

	const onSubmit = async (values: z.infer<typeof formSchema>) => {
		try {
			const url = qs.stringifyUrl({
				url: `${socketUrl}/${id}`,
				query: socketQuery,
			});
			await axios.patch(url, values);
			form.reset();
			setIsEditing(false);
			// router.refresh();
		} catch (error) {
			console.error(error);
		}
	};

	const onMemberClick = () => {
		if(member?.id === currentMember.id) return;
		router.push(`/servers/${params?.serverId}/conversations/${member.id}`);
	}

	return (
		<div className="group relative w-full min-w-0 rounded-md px-3 py-2.5 hover:bg-secondary/60 focus-within:bg-secondary/60 sm:px-4">
			<div className="flex w-full min-w-0 items-start gap-3">
				<button type="button" onClick={onMemberClick} aria-label={member.profile.name} className="shrink-0 rounded-md">
					<UserAvatar src={member.profile.imageUrl ?? undefined} />
				</button>
				<div className="flex min-w-0 flex-1 flex-col">
					<div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
						<div className="flex items-center">
							<button type="button" onClick={onMemberClick} className="break-all text-left text-sm font-semibold hover:underline">
								{member.profile.name}
							</button>
							<ActionTooltip label={member.role}>{roleIconMap[member.role]}</ActionTooltip>
						</div>
						<span className="text-[11px] tabular-nums text-muted-foreground">{timestamp}</span>
					</div>
					{isImage && (
						<a
							href={fileUrl}
							target="_blank"
							rel="noreferrer noopener"
							className="relative mt-2 flex w-48 max-w-full items-center overflow-hidden rounded-lg border bg-secondary aspect-video"
						>
							<Image src={fileUrl} alt={content} fill className="object-cover" />
						</a>
					)}
					{isPDF && (
						<a
							href={fileUrl}
							target="_blank"
							rel="noreferrer noopener"
							className="relative mt-2 flex w-48 max-w-full items-center overflow-hidden rounded-lg border bg-secondary aspect-video"
						>
							<FileText aria-label="PDF attachment" className="m-auto size-8 text-primary" />
						</a>
					)}
					{!fileUrl && !isEditing && (
						<p
							className={cn(
								"whitespace-pre-wrap break-words text-sm leading-6 text-foreground",
								deleted && "mt-1 text-xs italic text-muted-foreground"
							)}
						>
							{content}
							{isUpdated && !deleted && (
								<span className="ml-2 text-[11px] text-muted-foreground">(edited)</span>
							)}
						</p>
					)}
					{!fileUrl && isEditing && (
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(onSubmit)}
								className="flex items-center w-full gap-x-2 pt-2"
							>
								<FormField
									control={form.control}
									name="content"
									render={({ field }) => (
										<FormItem className="flex-1">
											<FormControl>
												<div className="relative w-full">
													<Input
														disabled={isLoading}
														className="bg-background"
														placeholder="Edited Message"
														{...field}
													/>
												</div>
											</FormControl>
										</FormItem>
									)}
								/>
								<Button disabled={isLoading} size="sm" variant="primary">
									Save
								</Button>
							</form>
							<span className="mt-1 text-[10px] text-zinc-400">
								Press escape to cancel , enter to save
							</span>
						</Form>
					)}
				</div>
			</div>
			{canDeleteMessage && (
				<div className="mt-1 flex w-fit items-center gap-0.5 rounded-md border bg-popover p-0.5 sm:absolute sm:-top-2 sm:right-4 sm:mt-0 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
					{canEditMessage && (
						<ActionTooltip label="Edit">
							<button type="button" aria-label="Edit" onClick={() => setIsEditing(true)}
								className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"><Edit aria-hidden="true" className="size-4" /></button>
						</ActionTooltip>
					)}
					<ActionTooltip label="Delete">
						<button type="button" aria-label="Delete" onClick={() =>
								onOpen("deleteMessage", { apiUrl: `${socketUrl}/${id}`, query: socketQuery })
							}
							className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"><Trash aria-hidden="true" className="size-4" /></button>
					</ActionTooltip>
				</div>
			)}
		</div>
	);
}
