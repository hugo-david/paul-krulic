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
					hasImage ? "md:flex-row md:items-start md:gap-20" : "",
				)}
			>
				<div
					className={cn(
						"flex flex-col space-y-6",
						hasImage ? "md:flex-1" : "w-full",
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
								className="inline-flex w-fit items-center border border-black px-6 py-3 font-medium text-sm hover:underline"
							>
								Voir l'exposition
							</a>
						)}

						<Link href="/exhibitions">Voir toutes les expositions</Link>
					</div>
				</div>

				{/* Image à droite si disponible - carré d'environ 1/3 de la largeur */}
				{hasImage && section.image && (
					<div className="flex items-start justify-center md:shrink-0">
						<Image
							src={getStrapiMediaUrl(section.image.url)}
							alt={section.image.alternativeText || "Exhibition"}
							width={320}
							height={320}
							className="aspect-square w-80 object-cover md:w-80 lg:w-96"
						/>
					</div>
				)}
			</div>
		</div>
	);
}
