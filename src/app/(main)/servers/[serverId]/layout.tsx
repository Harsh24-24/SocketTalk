import { ServerSideBar } from "@/components/layout/server-side-bar";
import { prisma } from "@/lib/prismadb";
import { getCurrentProfile, getServer } from "@/lib/query";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ServerIdLayout(props: {children: React.ReactNode , params: Promise<{serverId: string}>}) {
    const params = await props.params;

    const {
        children
    } = props;

    const profile = await getCurrentProfile();
    if (!profile) {
        return (await auth()).redirectToSignIn();
    }
    const server = await getServer(params.serverId, profile.id);
    if (!server) {
        return redirect("/");
    }
    return (
		<section className="flex h-full min-h-0 overflow-hidden">
			<aside className="hidden w-[var(--sidebar-width)] shrink-0 md:flex" aria-label="Server navigation">
				<ServerSideBar serverId={params.serverId} />
			</aside>
			<div className="min-w-0 flex-1 overflow-hidden">{children}</div>
		</section>
	);
}
