import { SideBar } from "@/components/layout/side-bar";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Discord Clone",
	description:
		"A Full-Featured Real Time (Video , Audio , Chat) Application",
	openGraph: {
		type: "website",
	},
};

export default async function Layout({ children }: { children: React.ReactNode }) {
	return (
		<section className="app-shell flex h-dvh min-h-0 overflow-hidden">
			<aside className="app-rail hidden w-[var(--rail-width)] shrink-0 md:flex" aria-label="Servers">
				<SideBar />
			</aside>
			<main className="min-h-0 min-w-0 flex-1 overflow-auto">{children}</main>
		</section>
	);
}
