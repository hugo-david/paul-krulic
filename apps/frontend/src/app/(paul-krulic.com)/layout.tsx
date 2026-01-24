import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { Footer } from "@/src/components/layout/footer";
import { Navbar } from "@/src/components/layout/navbar";
import { ScrollToTop } from "@/src/components/layout/scroll-to-top";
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
			<div className="min-h-screen">
				<Navbar />
				<div className="md:grid md:grid-cols-[auto_1fr]">
					<SidebarIndex />

					<main className="flex min-h-screen flex-col px-3 md:pr-6">
						<div className="flex-1">{children}</div>
					</main>
				</div>

				<section className="mt-24 space-y-6 px-3 md:px-0">
					<ScrollToTop />
					<div className="h-px bg-primary-500" />
					<ContactForm />
					<Footer />
				</section>
			</div>
		</HydrationBoundary>
	);
}
