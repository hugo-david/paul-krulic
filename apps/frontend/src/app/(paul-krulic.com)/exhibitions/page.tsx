import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ExhibitionList } from "@/features/exhibition/components/list";
import { getQueryClient } from "@/libs/tanstack-query";
import { exhibitionQueries } from "@/queries/exhibition-query";

export default async function ExhibitionIndexPage() {
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(exhibitionQueries.index());

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<ExhibitionList />
		</HydrationBoundary>
	);
}
