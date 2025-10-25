import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { AboutCoverImage } from "@/src/features/about/components/cover-image";
import { AboutPageSections } from "@/src/features/about/components/sections";
import { getQueryClient } from "@/src/libs/tanstack-query";
import { aboutApi } from "@/src/queries/about-api";
import { aboutQueries } from "@/src/queries/about-query";

export default async function AboutPage() {
	const client = getQueryClient();

	await client.prefetchQuery({
		queryKey: aboutQueries.list().queryKey,
		queryFn: async () => aboutApi.list(),
	});

	return (
		<HydrationBoundary state={dehydrate(client)}>
			<div className="w-full space-y-28">
				<AboutCoverImage />
				<AboutPageSections />
			</div>
		</HydrationBoundary>
	);
}
