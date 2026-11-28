"use client"
import { ActionTooltip } from '@/components/ui/action-tooltip';
import { cn } from '@/lib/utils';
import { Channel, ChannelType, MemberRole, Server } from '@prisma/client'
import { Edit, Hash, Mic, Trash, Video ,Lock} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import React from 'react'
import { useStore } from "@/store/store";
import { ModalType } from '@/types/store';

interface ServerChannelParams {
    channel : Channel;
    server : Server,
    role?: MemberRole
}

const iconMap = {
    [ChannelType.TEXT]: Hash,
    [ChannelType.AUDIO]: Mic,
    [ChannelType.VIDEO]: Video
};

export  function ServerChannel({channel,server,role}:ServerChannelParams) {
	const onOpen = useStore.use.onOpen();

    const router = useRouter();
    const params = useParams();

    const Icon = iconMap[channel.type];
    const onClick = () => {
		router.push(`/servers/${params?.serverId}/channels/${channel.id}`);
	};
    const onAction = (e:React.MouseEvent, action:ModalType) => {
        e.stopPropagation();
        onOpen(action,{server,channel});
    }

  return (
		<div className={cn(
			"group mb-0.5 flex min-w-0 items-center rounded-md hover:bg-accent",
			params?.channelId === channel.id && "bg-[hsl(var(--selected))]"
		)}>
			<button type="button" onClick={onClick} aria-current={params?.channelId === channel.id ? "page" : undefined}
				className="flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-left text-[13px] font-medium text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground">
				<Icon aria-hidden="true" className="size-4 shrink-0" />
				<span className="truncate">{channel.name}</span>
				{channel.name === "general" && <Lock aria-hidden="true" className="ml-auto size-3 shrink-0" />}
			</button>
			{channel.name !== "general" && role !== MemberRole.GUEST && (
				<div className="flex shrink-0 items-center pr-1">
					<ActionTooltip label="Edit">
						<button type="button" aria-label="Edit" onClick={(e) => onAction(e, "editChannel")}
							className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-background hover:text-foreground lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
							<Edit aria-hidden="true" className="size-3.5" />
						</button>
					</ActionTooltip>
					<ActionTooltip label="Delete">
						<button type="button" aria-label="Delete" onClick={(e) => onAction(e, "deleteChannel")}
							className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-background hover:text-foreground lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
							<Trash aria-hidden="true" className="size-3.5" />
						</button>
					</ActionTooltip>
				</div>
			)}
		</div>
  );
}
