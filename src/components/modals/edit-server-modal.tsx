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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UploadDropzone } from "@/lib/uploadthing";
import { useStore } from "@/store/store";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function EditServerModal() {
	const router = useRouter();
	const type = useStore.use.type();
	const isOpen = useStore.use.isOpen();
	const onClose = useStore.use.onClose();
	const data = useStore.use.data();

	const isModelOpen = isOpen && type === "editServer";

	const schema = z.object({
		name: z.string().min(1, { message: "Server name is required" }),
		imageUrl: z.string().min(1, { message: "Image URL is invalid" }),
	});
	const form = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			name: "",
			imageUrl: "",
		},
	});

	useEffect(() => {
		if (data?.server) {
			form.setValue("name", data?.server?.name as string);
			form.setValue("imageUrl", data?.server?.imageUrl as string);
		} else {
			form.reset({
				name: "",
				imageUrl: "",
			});
		}
	}, [isModelOpen, data?.server, form]);

	const { register, handleSubmit, formState, watch } = form;

	const isLoading = formState.isSubmitting;

	const onSubmit = async (values: z.infer<typeof schema>) => {
		console.log(values);
		try {
			await axios.patch(`/api/servers/${data?.server?.id}`, values);
			form.reset();
			router.refresh();
			onClose();
		} catch (error) {
			console.log(error);
		}
	};
	const handleClose = () => {
		form.reset();
		onClose();
	};
	return (
		<Dialog open={isModelOpen} onOpenChange={handleClose}>
			<DialogContent className="p-0">
				<DialogHeader className="pb-1 pl-5 pr-12 pt-5">
					<DialogTitle className="text-lg font-semibold tracking-tight">Customize your server</DialogTitle>
					<DialogDescription className="text-muted-foreground">
						Give your sever a personality with a name and an image. You can always change these later.
					</DialogDescription>
				</DialogHeader>
				<Form {...form}>
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
						<div className="space-y-5 px-6">
							<div className="flex items-center justify-center text-center">
								<FormField
									control={form.control}
									name="imageUrl"
									render={({ field }) => (
										<FormItem>
											<FormControl>
												{field?.value && field?.value?.split(".").pop() !== "pdf" ? (
													<div className="relative h-20 w-20">
														<Image
															fill
															objectFit="cover"
															src={field.value}
															className="rounded-full"
															alt="Server Image"
														/>
														<Button
															onClick={() => field.onChange("")}
															type="button"
															className="w-7 h-7  p-[.35rem] absolute bg-rose-500 hover:bg-rose-800 text-white top-0 right-0 rounded-full shadow-sm"
														>
															<svg
																xmlns="http://www.w3.org/2000/svg"
																className="h-6 w-6 "
																fill="none"
																viewBox="0 0 24 24"
																stroke="currentColor"
															>
																<path
																	strokeLinecap="round"
																	strokeLinejoin="round"
																	strokeWidth={2}
																	d="M6 18L18 6M6 6l12 12"
																/>
															</svg>
														</Button>
													</div>
												) : (
													<UploadDropzone
														className="mt-4  focus-visible:outline-zinc-700
													focus-visible:outline-dashed
													ut-button:bg-primary ut-button:text-primary-foreground ut-button:hover:bg-primary/90 ut-button:ut-readying:bg-primary/90 ut-button:ut-uploading:bg-primary/90 ut-button:after:bg-primary/80
													ut-label:text-foreground ut-allowed-content:text-muted-foreground
													"
														endpoint="serverImage"
														onClientUploadComplete={(res) => {
															field.onChange(res?.[0].url);
															console.log("Files: ", res);
															alert("Upload Completed");
														}}
														onUploadError={(error: Error) => {
															console.log("UploadthingERROR\n", error.message);

															alert(`ERROR! ${error.message}`);
														}}
														onUploadBegin={(name) => {
															// Do something once upload begins
															console.log("Uploading: ", name);
														}}
													/>
												)}
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
							<FormField
								control={form.control}
								name="name"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-xs font-medium text-muted-foreground">
											Server name
										</FormLabel>

										<FormControl>
											<Input
												disabled={isLoading}
												className="bg-background"
												placeholder="Enter server name"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<DialogFooter className="border-t bg-secondary px-6 py-4">
							<Button type="submit" variant="primary" disabled={isLoading} className="w-full">
								Save
							</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
	
		</Dialog>
	);
}
