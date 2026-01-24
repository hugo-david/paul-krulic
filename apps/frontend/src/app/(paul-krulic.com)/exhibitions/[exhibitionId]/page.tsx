import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ExhibitionComponent } from "@/features/exhibition/components/show";
import { getQueryClient } from "@/libs/tanstack-query";
import { exhibitionQueries } from "@/src/queries/exhibition-query";

type ExhibitionPageProps = {
	params: Promise<{
		exhibitionId: string;
	}>;
};

export default async function ExhibitionPage({ params }: ExhibitionPageProps) {
	const { exhibitionId } = await params;
	const client = getQueryClient();

	await client.prefetchQuery(
		exhibitionQueries.show({ documentId: exhibitionId }),
	);

	return (
		<HydrationBoundary state={dehydrate(client)}>
			<ExhibitionComponent exhibitionId={exhibitionId} />
		</HydrationBoundary>
	);
}
