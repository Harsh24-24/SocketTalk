import { ourFileRouter } from "@/app/api/uploadthing/core";
import "@/app/globals.css";
import { ModalProvider } from "@/contexts/modal-provider";
import { QueryProvider } from "@/contexts/query-provider";
import { SocketProvider } from "@/contexts/socket-provider";
import { ThemeProvider } from "@/contexts/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import type { Metadata } from "next";
import { extractRouterConfig } from "uploadthing/server";

export const metadata: Metadata = {
	title: "Discord Clone",
	description: "A Full-Featured Real Time (Video , Audio , Chat) Application",
	openGraph: {
		type: "website",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth" suppressHydrationWarning>
			<body>
				<ClerkProvider
					afterSignOutUrl="/"
					appearance={{
						// Clerk v7 renders dark when the app is in dark mode, so light-only
						// element overrides (white card/buttons) would hide its light text.
						variables: { colorPrimary: "hsl(var(--primary))", borderRadius: "0.5rem" },
						elements: {
							card: "border border-border shadow-sm",
							formFieldInput: "min-h-10",
							socialButtonsBlockButtonText: "font-semibold",
						},
					}}
				>
					<ThemeProvider
						attribute="class"
						defaultTheme="dark"
						enableSystem={false}
						storageKey="discord-clone-theme"
						disableTransitionOnChange
					>
						<NextSSRPlugin
							/**
							 * The `extractRouterConfig` will extract **only** the route configs
							 * from the router to prevent additional information from being
							 * leaked to the client. The data passed to the client is the same
							 * as if you were to fetch `/api/uploadthing` directly.
							 */
							routerConfig={extractRouterConfig(ourFileRouter)}
						/>
						<SocketProvider>
							<QueryProvider>
								<ModalProvider />
								{children}
							</QueryProvider>
						</SocketProvider>
					</ThemeProvider>
				</ClerkProvider>
			</body>
		</html>
	);
}
