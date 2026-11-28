import React from 'react'
import { Menu } from 'lucide-react'
import { Sheet ,SheetContent,SheetTitle,SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { SideBar } from '@/components/layout/side-bar'
import { ServerSideBar } from '@/components/layout/server-side-bar'
export  function MobileToggle({serverId}: {serverId: string}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className='shrink-0 md:hidden' aria-label='Servers'>
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className='flex w-[min(21rem,calc(100vw-1rem))] gap-0 p-0 pr-8'>
        <SheetTitle className='sr-only'>Servers</SheetTitle>
        <div className='w-[var(--rail-width)] shrink-0'>
          <SideBar />
        </div>
        <ServerSideBar serverId={serverId} />
      </SheetContent>
    </Sheet>
  )
}
