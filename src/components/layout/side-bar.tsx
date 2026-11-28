
import { SideBarActions } from "@/components/layout/side-bar-actions";
import { SideBarItem } from "@/components/layout/side-bar-item";
import { ModeToggle } from "@/components/mode-toggler";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { getAllServers, getCurrentProfile } from "@/lib/query";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import appIcon from "@/app/icon-2.png";
import { redirect } from "next/navigation";


export  async function SideBar() {
	const profile = await getCurrentProfile();
	if (!profile) {
		return redirect("/");
	}

	const servers = await getAllServers(profile.id);

	return (
		<div className="flex h-full min-h-0 w-full flex-col items-center gap-3 border-r bg-background py-3 text-foreground">
			<Image src={appIcon} alt="" width={28} height={28} className="rounded-md" />
			<Separator className="mx-auto h-px w-8 bg-border" />
			<ScrollArea className="flex-1 w-full">
				{servers?.map((server) => (
					<div key={server.id} className="mb-2">
						<SideBarItem name={server.name} id={server.id} imageUrl={server.imageUrl} />
					</div>
				))}
			</ScrollArea>
			<SideBarActions />
			<div className="mt-auto flex flex-col items-center gap-2 border-t px-2 pt-3">
				<ModeToggle />
				<UserButton
					appearance={{
						elements: {
							userButtonAvatarBox: "size-8 rounded-lg",
						},
					}}
				/>
			</div>
		</div>
	);
}
