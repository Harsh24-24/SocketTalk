import type { Metadata } from "next";



export const metadata: Metadata = {
	title: "Discord Clone - Login",
	description: "Log in to Discord & Discuss with your friends .",
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return <div className="flex min-h-dvh items-center justify-center border-t-2 border-primary bg-background px-4 py-10 [&_.cl-rootBox]:max-w-full">{children}</div>;
}
