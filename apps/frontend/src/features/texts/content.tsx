"use client";

import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/src/components/ui/skeleton";
import { processor } from "@/src/libs/remark";
import { textQueries } from "@/src/queries/text-query";

type TextContentProps = {
	textId: string;
};

export function TextContent({ textId }: TextContentProps) {
	const { data: text, isPending } = useQuery(
		textQueries.getOne({ id: textId }),
	);

	return (
		<>
			{isPending ? (
				<TextHeaderPendingCard />
			) : (
				<div
					className="markdown-content whitespace-pre-wrap text-justify text-sm xl:max-w-4xl"
					dangerouslySetInnerHTML={{
						__html: processor.processSync(text?.data.content || ""),
					}}
				/>
			)}
		</>
	);
}

const TextHeaderPendingCard = () => {
	return (
		<div>
			{[1, 2, 3, 4].map((item) => (
				<Skeleton className="mb-1 h-4 w-full" key={item} />
			))}
		</div>
	);
};
