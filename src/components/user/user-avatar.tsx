import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
    src?: string ;
    className?: string;
}

export function UserAvatar({ src, className }: UserAvatarProps) {
	return (
		<Avatar className={cn("size-8 shrink-0 rounded-lg border bg-secondary", className)}>
			<AvatarImage src={src || "https://i.imgur.com/LFpAx5i.png"} alt="avatar" />
		</Avatar>
	);
}
