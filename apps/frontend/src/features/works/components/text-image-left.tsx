"use client";

import { div as MotionDiv } from "motion/react-m";
import Image from "next/image";
import { processor } from "@/src/libs/remark";
import type { TextImageSectionType } from "@/src/types/work";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

const imageVariant = {
	closed: { opacity: 0, scale: 0.95, y: 20 },
	open: { opacity: 1, scale: 1, y: 0 },
};

export function WorkSectionTextImageLeft({
	section,
}: {
	section: TextImageSectionType;
}) {
	if (!section.image) return null;

	return (
		<div className="flex flex-col gap-8 md:flex-row md:gap-24">
			<div className="flex w-full items-center justify-center md:w-1/2 md:justify-end">
				<MotionDiv
					variants={imageVariant}
					initial="closed"
					whileInView="open"
					viewport={{ once: true, margin: "-100px" }}
					transition={{
						duration: 0.2,
						ease: [0.25, 0.1, 0.25, 1],
					}}
				>
					<Image
						src={getStrapiMediaUrl(section.image.url)}
						alt={section.image.alternativeText || section.title || ""}
						width={320}
						height={320}
						className="aspect-square object-cover md:w-96"
					/>
				</MotionDiv>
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
