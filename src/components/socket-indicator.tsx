"use client"

import { useSocket } from "@/contexts/socket-provider"


export function SocketIndicator() {
    const {isConnected} = useSocket()
    if(!isConnected) {
        return (
            <span role="status" className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <span aria-hidden="true" className="size-2 rounded-full bg-[hsl(var(--warning))]" />
                <span className="sr-only sm:not-sr-only">
                Fallback: Polling every 1s
            </span>
        </span>

        )
    }
    return (
        <span role="status" className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-[hsl(var(--success))]" />
            <span className="sr-only sm:not-sr-only">
            Live : Realtime updates
        </span>
        </span>
    )
}
