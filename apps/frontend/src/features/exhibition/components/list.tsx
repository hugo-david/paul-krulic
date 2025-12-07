"use client";

import { useQuery } from "@tanstack/react-query";
import { ExhibitionCard } from "@/features/exhibition/components/card";
import { exhibitionQueries } from "@/queries/exhibition-query";

export function ExhibitionList() {
	const { data: exhibitions } = useQuery(exhibitionQueries.index());

	return (
		<div className="flex flex-wrap gap-14 py-6 md:py-24">
			{exhibitions?.data.map((e) => (
				<ExhibitionCard key={e.documentId} exhibition={e} />
			))}
		</div>
	);
}
