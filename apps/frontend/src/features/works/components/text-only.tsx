"use client";

import { processor } from "@/src/libs/remark";
import type { TextSectionType } from "@/src/types/work";

export function WorkSectionTextOnly({ section }: { section: TextSectionType }) {
	return (
		<div className="flex max-w-3xl flex-col">
			{section.title && (
				<h2 className="font-semibold text-lg md:text-lg">{section.title}</h2>
			)}
			<div
				className="markdown-content whitespace-pre-wrap text-justify text-sm md:text-base"
				dangerouslySetInnerHTML={{
					__html: processor.processSync(section.content || ""),
				}}
			/>
		</div>
	);
}
