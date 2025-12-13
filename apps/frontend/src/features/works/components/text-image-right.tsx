"use client";

import Image from "next/image";
import { processor } from "@/src/libs/remark";
import type { TextImageSectionType } from "@/src/types/work";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkSectionTextImageRight({
	section,
}: {
	section: TextImageSectionType;
}) {
	if (!section.image) return null;

	return (
		<div className="flex flex-col gap-8 md:flex-row md:gap-24">
			<div className="flex flex-col space-y-4 md:w-1/2 md:space-y-6">
				{section.title && (
					<h2 className="font-semibold text-lg md:text-xl">{section.title}</h2>
				)}
				<div
					className="markdown-content whitespace-pre-wrap text-justify text-sm"
					dangerouslySetInnerHTML={{
						__html: processor.processSync(section.content || ""),
					}}
				/>
			</div>

			<div className="md:h-auto md:w-1/2">
				<Image
					src={getStrapiMediaUrl(section.image.url)}
					alt={section.image.alternativeText || section.title || ""}
					width={section.image.width}
					height={section.image.height}
					className="h-full w-full object-cover"
				/>
			</div>
		</div>
	);
}
