"use client";

import { Button } from "@/components/ui/button";
import { useSocket } from "@/contexts/socket-provider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type CallInvite = {
	callerName: string;
	serverId: string;
	memberId: string;
};

export function IncomingCall() {
	const { socket } = useSocket();
	const router = useRouter();
	const [invite, setInvite] = useState<CallInvite | null>(null);

	useEffect(() => {
		if (!socket) return;
		let timeout: ReturnType<typeof setTimeout>;
		const onIncoming = (nextInvite: CallInvite) => {
			clearTimeout(timeout);
			setInvite(nextInvite);
			timeout = setTimeout(() => setInvite(null), 30_000);
		};
		socket.on("call:incoming", onIncoming);
		return () => {
			clearTimeout(timeout);
			socket.off("call:incoming", onIncoming);
		};
	}, [socket]);

	if (!socket || !invite) return null;

	return (
		<section aria-label="Incoming video call" className="fixed right-4 top-4 z-[60] w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-l-2 border-l-primary bg-popover p-4 text-popover-foreground shadow-lg">
			<p role="alert" className="font-semibold">{invite.callerName} is calling</p>
			<div className="mt-3 flex justify-end gap-2">
				<Button variant="outline" onClick={() => setInvite(null)}>Dismiss</Button>
				<Button variant="primary" onClick={() => {
					setInvite(null);
					router.push(`/servers/${invite.serverId}/conversations/${invite.memberId}?video=true`);
				}}>Join call</Button>
			</div>
		</section>
	);
}
