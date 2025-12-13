"use client";

import Image from "next/image";
import { processor } from "@/src/libs/remark";
import type { TextImageSectionType } from "@/src/types/work";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkSectionTextImageLeft({
	section,
}: {
	section: TextImageSectionType;
}) {
	// Skip if image is missing
	if (!section.image) return null;

	return (
		<div className="flex flex-col gap-8 md:flex-row md:gap-24">
			<div className="flex w-full items-center md:w-1/2 md:justify-end">
				<Image
					src={getStrapiMediaUrl(section.image.url)}
					alt={section.image.alternativeText || section.title || ""}
					width={320}
					height={320}
					className="aspect-square w-96 object-cover"
				/>
			</div>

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
		</div>
	);
}
