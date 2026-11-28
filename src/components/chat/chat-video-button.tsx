"use client";

import { ActionTooltip } from "@/components/ui/action-tooltip";
import { Video, VideoOff } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";
import { useState } from "react";

export function ChatVideoButton({ conversationId }: { conversationId: string }) {
	const [starting, setStarting] = useState(false);
	const [error, setError] = useState("");
	const pathname = usePathname();
	const router = useRouter();
	const searchParams = useSearchParams();
	const isVideo = searchParams?.get("video");
	const Icon = isVideo ? VideoOff : Video;
	const tooltipLabel = isVideo ? "End video call" : "Start video call";

	const onClick = async () => {
		setError("");
		if (!isVideo) {
			setStarting(true);
			try {
				const response = await fetch("/api/calls", {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({ conversationId }),
				});
				if (!response.ok) throw new Error();
			} catch {
				setError("Could not send the call invite.");
				return;
			} finally {
				setStarting(false);
			}
		}
		const url = qs.stringifyUrl(
			{
				url: pathname || "",
				query: {
					video: isVideo ? undefined : true,
				},
			},
			{ skipNull: true }
		);
		router.push(url);

	};
	return (
		<>
		{error && <span role="alert" className="mr-2 text-xs text-red-500">{error}</span>}
		<ActionTooltip side="bottom" label={tooltipLabel}>
			<button type="button" aria-label={tooltipLabel} disabled={starting} onClick={onClick} className="grid size-10 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50">
				<Icon className="size-4" />
			</button>
		</ActionTooltip>
		</>
	);
}
