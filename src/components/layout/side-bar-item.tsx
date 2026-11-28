"use client";
import { ActionTooltip } from "@/components/ui/action-tooltip";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

interface SideBarItemProps {
	name: string;
	id: string;
	imageUrl: string | null;
}

export function SideBarItem({ name, id, imageUrl }: SideBarItemProps) {
	const router = useRouter();
	const params = useParams();



	return (
		<ActionTooltip side="right" align="center" label={name}>
			<button
				onClick={() => {
					router.push(`/servers/${id}`);
				}}
				type="button"
				aria-label={name}
				aria-current={params?.serverId === id ? "page" : undefined}
				className="group mx-auto grid size-11 place-items-center rounded-lg border border-transparent hover:bg-accent aria-[current=page]:border-primary aria-[current=page]:bg-[hsl(var(--selected))]"
			>

				<div
					className="relative grid size-8 place-items-center overflow-hidden rounded-md bg-secondary text-xs font-semibold text-muted-foreground"
				>
					{imageUrl ? <Image fill sizes="32px" src={imageUrl} alt="" className="object-cover" /> : <span aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>}
				</div>
			</button>
		</ActionTooltip>
	);
}
