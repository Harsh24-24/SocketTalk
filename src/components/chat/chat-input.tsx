"use client";

import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import z from "zod";
import axios from "axios";
import qs from "query-string";
import { useStore } from "@/store/store";
import { EmojiPicker } from "@/components/ui/emoji-picker";
import { useRouter } from "next/navigation";
interface ChatInputProps {
	apiUrl: string;
	query: Record<string, any>;
	name: string;
	type: "conversation" | "channel";
}

const formSchema = z.object({
	content: z.string().min(1),
});
export function ChatInput({ apiUrl, query, name, type }: ChatInputProps) {
	const router = useRouter();
	const onOpen = useStore.use.onOpen();
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			content: "",
		},
	});
	const isLoading = form.formState.isSubmitting;

	const onSubmit = async (values: z.infer<typeof formSchema>) => {
		try {
            const url = qs.stringifyUrl({
                url: apiUrl,
                query
            });
            await axios.post(url, values);
			form.reset();
			router.refresh();
        } catch (error) {
            console.error(error);
        }
	};
	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="shrink-0 border-t bg-secondary/40 px-3 py-3 sm:px-5">
				<FormField
					control={form.control}
					name="content"
					render={({ field }) => (
						<FormItem>
							<FormControl>
								<div className="mx-auto flex max-w-5xl items-center gap-1 rounded-lg border bg-background p-1 focus-within:border-primary sm:gap-2">
									<button
										type="button"
										aria-label="Attach file"
										onClick={() =>onOpen("messageFile", { apiUrl,query })}
										className="grid size-9 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50"
									>
										<Plus className="size-4" />
									</button>
									<Input
										disabled={isLoading}
										className="h-10 min-w-0 flex-1 border-transparent bg-transparent px-2"
										aria-label="Message"
										placeholder={`Message ${type === "conversation" ? name : "#" + name}`}
										{...field}
									/>
									<div className="shrink-0">
										<EmojiPicker onChange={
											(value) => form.setValue("content", field.value + " " + value)
										} />
									</div>
									<button type="submit" aria-label="Send message" disabled={isLoading} className="grid size-9 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50 border bg-secondary">
										<Send aria-hidden="true" className="size-4" />
									</button>
								</div>
							</FormControl>
						</FormItem>
					)}
				/>
			</form>
		</Form>
	);
}
