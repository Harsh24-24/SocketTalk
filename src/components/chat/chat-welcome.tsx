import { Hash } from 'lucide-react';
import React from 'react'

interface ChatWelcomeProps {
    name: string;
    type: "channel" | "conversation";
    }

export  function ChatWelcome({ name, type }: ChatWelcomeProps) {
  return (
    <div className='mx-auto mb-4 w-full max-w-5xl space-y-2 px-4 pb-3 sm:px-7'>
        {type === "channel" && (
            <div className='grid size-10 place-items-center rounded-lg border bg-secondary text-primary' >
                <Hash className='size-5'/>
            </div>
        )}
        <p className="break-words text-xl font-semibold tracking-tight">
            {type === "channel" ? "Welcome to #" : ""}{name}
        </p>
        <p className="break-words text-sm text-muted-foreground">
            {type === "channel" ? `This is the start of the #${name} channel.` : `This is the start of the conversation with ${name}.`}
        </p>
    </div>
  )
}
