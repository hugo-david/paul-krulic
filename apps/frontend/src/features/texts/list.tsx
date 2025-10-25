"use client";

import { useQuery } from "@tanstack/react-query";
import { TextCard } from "@/features/texts/card";
import { textQueries } from "@/src/queries/text-query";

export function TextsList() {
	const { data: texts, isPending: isTextsPending } = useQuery(
		textQueries.list(),
	);
	return (
		<div className="flex flex-wrap gap-14 py-6 md:py-24">
			{texts?.data.map((t) => (
				<TextCard key={t.documentId} text={t} />
			))}
		</div>
	);
}
