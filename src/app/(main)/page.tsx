import { UserButton } from "@clerk/nextjs";
import { UserDetails } from "@/components/user/user-details";
import { ModeToggle } from "@/components/mode-toggler";
import { initProfile, getFirstServer } from "@/lib/query";
import { InitialModel } from "@/components/modals/initial-model";

export default async function Home() {
	const profile = await initProfile();
	console.log(profile);

	const server = await getFirstServer(profile.id);

	return (
		<section className="home-overview min-h-full w-full">
			<header className="flex h-14 items-center justify-end gap-3 border-b bg-secondary/40 px-4 sm:px-8">
				<ModeToggle />
				<UserButton appearance={{ elements: { userButtonAvatarBox: "size-7" } }} />
			</header>
			{!server && <InitialModel />}
			<UserDetails />
		</section>
	);
}
