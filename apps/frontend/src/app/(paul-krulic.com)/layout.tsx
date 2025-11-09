import type { PropsWithChildren } from "react";
import { Navbar } from "@/src/components/layout/navbar";
import { SidebarIndex } from "@/src/components/layout/sidebar";
import { ContactForm } from "@/src/features/contact/components/form";

type Props = PropsWithChildren<{ children: React.ReactNode }>;

export default async function Layout({ children }: Props) {
	return (
		<div className="md:grid md:grid-cols-[auto_1fr]">
			<Navbar />
			<SidebarIndex />
			<main className="space-y-24 px-3 md:pr-6">
				{children}
				<div className="md:-ml-56">
					<ContactForm />
					<div className="mt-4 border border-b-primary-500">Footer</div>
				</div>
			</main>
		</div>
	);
}
