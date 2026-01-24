import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { TextsList } from "@/src/features/texts/list";
import { getQueryClient } from "@/src/libs/tanstack-query";
import { textQueries } from "@/src/queries/text-query";

export default async function TextsPage() {
	const queryClient = getQueryClient();

	await queryClient.prefetchQuery(textQueries.list());

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<TextsList />
		</HydrationBoundary>
	);
}
