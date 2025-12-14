import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { WorkList } from "@/features/works/components/list";
import { getQueryClient } from "@/src/libs/tanstack-query";
import { workQueries } from "@/src/queries/work/queries";

export default async function WorksPage() {
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(workQueries.list());

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<WorkList />
		</HydrationBoundary>
	);
}
