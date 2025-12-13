"use client";

import { useQuery } from "@tanstack/react-query";
import { WorkCard } from "@/features/works/components/card";
import { workQueries } from "@/src/queries/work/queries";

export function WorkList() {
	const { data: works } = useQuery(workQueries.list());
	return (
		<div className="flex flex-wrap gap-14 py-6 md:py-24">
			{works?.data.map((w) => (
				<WorkCard key={w.documentId} work={w} />
			))}
		</div>
	);
}
