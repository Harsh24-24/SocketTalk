"use client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { Smile } from "lucide-react";
import { useTheme } from "next-themes";

interface EmojiPickerProps {
	onChange: (value: string) => void;
}

export function EmojiPicker({ onChange }: EmojiPickerProps) {
    const {resolvedTheme} = useTheme();
	return (
		<Popover>
			<PopoverTrigger type="button" aria-label="Emoji" className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
				<Smile aria-hidden="true" className="size-4" />
			</PopoverTrigger>
			<PopoverContent
				side="top"
				align="end"
				sideOffset={12}
				className="w-auto max-w-[calc(100vw-1rem)] overflow-auto border bg-popover p-0 shadow-lg"
			>
				<Picker theme={resolvedTheme} data={data} onEmojiSelect={(emoji: any) => onChange(emoji.native)} />
			</PopoverContent>
		</Popover>
	);
}
