import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ShowWork } from "@/features/works/components/show";
import { getQueryClient } from "@/libs/tanstack-query";
import { workQueries } from "@/queries/work/queries";

type WorkPageProps = {
	params: Promise<{ workId: string }>;
};

export default async function WorkPage({ params }: WorkPageProps) {
	const { workId } = await params;
	const client = getQueryClient();

	await client.prefetchQuery(workQueries.show({ workId }));

	return (
		<HydrationBoundary state={dehydrate(client)}>
			<ShowWork workId={workId} />
		</HydrationBoundary>
	);
}
