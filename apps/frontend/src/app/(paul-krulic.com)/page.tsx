import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";
import { HomeFilters } from "@/src/features/home/filters";
import { HomeWorkList } from "@/src/features/home/list";
import PinnedWorks from "@/src/features/home/pinned";
import { getQueryClient } from "@/src/libs/tanstack-query";
import { workQueries } from "@/src/queries/work/queries";

export default async function Home() {
	const client = getQueryClient();
	await client.prefetchQuery(workQueries.list());

	return (
		<HydrationBoundary state={dehydrate(client)}>
			<div className="flex flex-col gap-7 md:gap-14">
				<PinnedWorks />
				<Suspense fallback={<div>Chargement...</div>}>
					<HomeFilters />
					<HomeWorkList />
				</Suspense>
			</div>
		</HydrationBoundary>
	);
}
