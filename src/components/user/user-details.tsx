"use client";

import { UserAvatar } from "@/components/user/user-avatar";
import { useSession, useUser } from "@clerk/nextjs";

function Row({ desc, value }: { desc: string; value: string }) {
	return (
		<div className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
			<dt className="text-sm font-medium">{desc}</dt>
			<dd className="break-words text-sm text-muted-foreground">{value}</dd>
		</div>
	);
}

function formatDate(date: Date) {
	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

function formatDateWithNumbers(date: Date): string {
	return date.toLocaleString("en-US", {
		month: "numeric",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
		second: "2-digit",
		hour12: true,
	});
}

export function UserDetails() {
	const { user } = useUser();
	const { session } = useSession();

	if (!user || !session) return null;

	return (
		<section className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
			<div className="flex items-center gap-4 border-b pb-5">
				<UserAvatar src={user.imageUrl} className="size-14 rounded-xl" />
				{user.firstName && user.lastName && (
					<h1 className="min-w-0 break-words text-2xl font-semibold tracking-tight">{user.firstName} {user.lastName}</h1>
				)}
			</div>
			<dl className="divide-y">
				<Row desc="Email" value={user.emailAddresses[0].emailAddress} />
				<Row desc="Last signed in" value={formatDate(user.lastSignInAt!)} />
				<Row desc="Joined on" value={formatDate(user.createdAt!)} />
				<Row desc="User ID" value={user.id} />
			</dl>
			<h2 className="mb-2 mt-8 border-b pb-3 text-base font-semibold">Session details</h2>
			<dl className="divide-y">
				<Row desc="Session ID" value={session.id} />
				<Row desc="Status" value={session.status} />
				<Row desc="Last active" value={formatDateWithNumbers(session.lastActiveAt)} />
				<Row desc="Session expiration" value={formatDateWithNumbers(session.expireAt)} />
			</dl>
		</section>
	);
}
