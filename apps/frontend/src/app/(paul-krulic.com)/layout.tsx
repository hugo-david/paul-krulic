import type { PropsWithChildren } from "react";
import { Navbar } from "@/src/components/layout/navbar";
import { SidebarIndex } from "@/src/components/layout/sidebar";

type Props = PropsWithChildren<{ children: React.ReactNode }>;

export default async function Layout({ children }: Props) {
	return (
		<div className="md:grid md:grid-cols-[auto_1fr]">
			<Navbar />
			<SidebarIndex />
			<main className="px-3 md:pr-6">{children}</main>
		</div>
	);
}
