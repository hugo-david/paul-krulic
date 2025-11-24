import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { Footer } from "@/src/components/layout/footer";
import { Navbar } from "@/src/components/layout/navbar";
import { SidebarIndex } from "@/src/components/layout/sidebar";
import { ContactForm } from "@/src/features/contact/components/form";
import { getQueryClient } from "@/src/libs/tanstack-query";
import { contactQueries } from "@/src/queries/contact/queries";

type Props = PropsWithChildren<{ children: React.ReactNode }>;

export default async function Layout({ children }: Props) {
	const client = getQueryClient();
	await client.prefetchQuery(contactQueries.list());

	return (
		<HydrationBoundary state={dehydrate(client)}>
			<div className="md:grid md:grid-cols-[auto_1fr]">
				<Navbar />
				<SidebarIndex />
				<main className="space-y-24 px-3 md:pr-6">
					{children}
					<div className="md:-ml-72 md:-mr-6 space-y-6">
						<div className="h-px bg-primary-500" />
						<ContactForm />
						<Footer />
						{/*<div className="mt-4 border border-t-primary-500">Footer</div>*/}
					</div>
				</main>
			</div>
		</HydrationBoundary>
	);
}
