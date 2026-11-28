"use client"
import { ActionTooltip } from "@/components/ui/action-tooltip";
import { useStore } from "@/store/store";
import { Plus } from "lucide-react";

export function SideBarActions() {
	const onOpen = useStore.use.onOpen();
	return (
		<div>
			<ActionTooltip align="center" side="right" label="Add a server">
				<button onClick={() => onOpen("createServer")} type="button" aria-label="Add a server" className="group grid h-10 w-10 place-items-center rounded-lg border border-dashed bg-secondary text-muted-foreground hover:border-primary hover:text-primary">
					<div className="grid place-items-center">
						<Plus size={18} aria-hidden="true" />
					</div>
				</button>
			</ActionTooltip>
		</div>
	);
}
