"use client";

import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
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

	const handleExport = () => {
		if (!text?.data) return;

		const content = `${text.data.title}\n\n${text.data.description}\n\n${text.data.content}`;
		const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `${text.data.title}.txt`;
		link.click();
		URL.revokeObjectURL(url);
	};

	return (
		<>
			{isPending ? (
				<TextHeaderPendingCard />
			) : (
				<div className="mx-auto w-full xl:max-w-3xl">
					<div className="mb-4 flex justify-end">
						<button
							type="button"
							onClick={handleExport}
							className="flex h-6 w-6 items-center justify-center rounded-full border text-primary-500 transition-colors hover:cursor-pointer hover:bg-neutral-100"
						>
							<Download
								size={14}
								strokeWidth={1.5}
								// className="text-neutral-500"
							/>
						</button>
					</div>
					<div
						className="markdown-content whitespace-pre-wrap text-justify text-sm"
						dangerouslySetInnerHTML={{
							__html: processor.processSync(text?.data.content || ""),
						}}
					/>
				</div>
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
