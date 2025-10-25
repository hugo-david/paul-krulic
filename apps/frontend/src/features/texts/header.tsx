"use client";

import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/src/components/ui/skeleton";
import { textQueries } from "@/src/queries/text-query";

type TextHeaderProps = {
	textId: string;
};

export function TextHeader({ textId }: TextHeaderProps) {
	const { data: text, isPending } = useQuery(
		textQueries.getOne({ id: textId }),
	);

	return (
		<>
			{isPending ? (
				<TextHeaderPendingCard />
			) : (
				<div className="w-full space-y-3 md:w-2/3">
					<h1 className="font-semibold text-xl uppercase">
						{text?.data.title}
					</h1>
					<h2>{text?.data.description}</h2>
				</div>
			)}
		</>
	);
}

const TextHeaderPendingCard = () => {
	return (
		<div className="w-full space-y-3 md:w-2/3">
			<Skeleton className="h-4 w-full" />
			<Skeleton className="h-4 w-1/2" />
		</div>
	);
};
