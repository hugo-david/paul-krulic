"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { processor } from "@/src/libs/remark";
import type { PinnedSectionType } from "@/src/types/work";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkPinnedSection({ section }: { section: PinnedSectionType }) {
	const hasImage = section.image !== null;

	return (
		<div className="border-border border-t border-b py-8 text-sm md:py-12">
			<div
				className={cn(
					"flex flex-col gap-8",
					hasImage
						? "md:flex-row md:items-center md:justify-center md:gap-24"
						: "",
				)}
			>
				<div
					className={cn(
						"flex flex-col space-y-6",
						hasImage ? "md:w-1/2" : "w-full",
					)}
				>
					<div
						className="markdown-content whitespace-pre-wrap"
						dangerouslySetInnerHTML={{
							__html: processor.processSync(section.content || ""),
						}}
					/>
					<div className="flex items-center gap-4">
						{section.exhibition_url && (
							<a
								href={section.exhibition_url}
								className="inline-flex w-fit items-center border border-black px-6 py-3 font-medium text-sm hover:underline hover:underline-offset-3"
							>
								Voir l'exposition
							</a>
						)}

						<Link href="/exhibitions" className="underline underline-offset-3">
							Voir toutes les expositions
						</Link>
					</div>
				</div>

				{hasImage && section.image && (
					<div className="md:w-1/2">
						<Image
							src={getStrapiMediaUrl(section.image.url)}
							alt={section.image.alternativeText || "Exhibition"}
							width={section.image.width}
							height={section.image.height}
							className="h-64 w-64 object-cover"
						/>
					</div>
				)}
			</div>
		</div>
	);
}
