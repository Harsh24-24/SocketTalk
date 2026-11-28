"use client"

import { UserAvatar } from '@/components/user/user-avatar';
import { cn } from '@/lib/utils';
import { Member, MemberRole, Profile, Server } from '@prisma/client';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import React from 'react'

interface ServerMemberProps {
    member: Member & {profile : Profile };
    server : Server ;
    }

const roleIconMap = {
	[MemberRole.GUEST]: null,
	[MemberRole.ADMIN]: <ShieldAlert className="text-rose-500 ml-2 h-4 w-4" />,
	[MemberRole.MODERATOR]: <ShieldCheck className="text-indigo-500 ml-2 h-4 w-4" />,
};

export  function ServerMember({ member, server }: ServerMemberProps) {
    const params = useParams()
    const router = useRouter()

    const icon = roleIconMap[member.role];
	const onClick = () => {
		router.push(`/servers/${params?.serverId}/conversations/${member.id}`);
	};
	return (
		<button
			onClick={onClick}
			type="button"
			aria-current={params?.memberId === member.id ? "page" : undefined}
			className={cn(
				"group mb-0.5 flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-left hover:bg-accent",
				params?.memberId === member.id && "bg-[hsl(var(--selected))]"
			)}
		>
			<UserAvatar src={member?.profile?.imageUrl ?? undefined} className="size-6 shrink-0 rounded-md" />
			<p
				className={cn(
					"min-w-0 truncate text-[13px] font-medium text-muted-foreground group-hover:text-foreground",
					params?.memberId === member.id && "text-foreground"
				)}
			>
				{member.profile?.name}
			</p>
			{icon}
		</button>
	);
}
