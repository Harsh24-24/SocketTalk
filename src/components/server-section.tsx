"use client";
import { ActionTooltip } from "@/components/ui/action-tooltip";
import { useStore } from "@/store/store";
import { ServerWithMembersWithProfiles } from "@/types/server";
import { ChannelType, MemberRole } from "@prisma/client";
import { Plus ,Settings} from "lucide-react";

interface ServerSectionProps {
	label: string;
	role?: MemberRole;
	sectionType: "channels" | "members";
	channelType?: ChannelType;
	server?: ServerWithMembersWithProfiles;
}

export function ServerSection({ label, role, sectionType, channelType, server }: ServerSectionProps) {
	const isOpen = useStore.use.isOpen();
	const onOpen = useStore.use.onOpen();

	return (
		<div className="flex min-h-8 items-center justify-between gap-2 px-2">
			<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
			{role !== MemberRole.GUEST && sectionType === "channels" && (
				<ActionTooltip label="Create Channel" side="top">
					<button
						type="button"
						aria-label="Create Channel"
						onClick={() => onOpen("createChannel",{channelType})}
						className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
					>
						<Plus className="h-4 w-4" />
					</button>
				</ActionTooltip>
			)}
			{role === MemberRole.ADMIN && sectionType === "members" && (
				<ActionTooltip label="Manage Members" side="top">
					<button
						type="button"
						aria-label="Manage Members"
						onClick={() => onOpen("manageMembers", { server })}
						className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-accent hover:text-foreground"
					>
						<Settings className="h-4 w-4" />
					</button>
				</ActionTooltip>
			)}
		</div>
	);
}
