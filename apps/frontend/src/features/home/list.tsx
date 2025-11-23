"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { FILTER_VALUES } from "@/features/home/filters";
import { workQueries } from "@/src/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function HomeWorkList() {
	const [workType] = useQueryState(
		"workType",
		parseAsStringEnum<(typeof FILTER_VALUES)[number]>([
			...FILTER_VALUES,
		]).withDefault(""),
	);

	const { data: works } = useQuery(workQueries["by-work-type"](workType));

	return (
		<div className="flex flex-wrap gap-8 md:gap-28">
			{works?.data.map((work, index) => {
				// Pattern: 2 images on same row (index 0, 1), then 1 full width (index 2)
				// Repeats every 3 items
				const positionInPattern = index % 3;

				if (positionInPattern === 0 || positionInPattern === 1) {
					// Two images side by side with gap
					return (
						<Link
							href={`/works/${work.documentId}`}
							key={work.documentId}
							className="aspect-[16/9] w-full space-y-1 md:aspect-[4/3] md:w-[calc(50%-3.5rem)]"
						>
							<Image
								src={getStrapiMediaUrl(work.cover_image.url)}
								alt={work.title}
								width={work.cover_image.width}
								height={work.cover_image.height}
								className="h-full w-full object-cover"
							/>
							<div className="text-sm hover:underline md:text-base">
								<p>{work.title}</p>
								<p>{work.date}</p>
							</div>
						</Link>
					);
				}

				// Full width image
				return (
					<Link
						href={`/works/${work.documentId}`}
						key={work.documentId}
						className="aspect-[16/9] w-full space-y-1"
					>
						<Image
							src={getStrapiMediaUrl(work.cover_image.url)}
							alt={work.title}
							width={work.cover_image.width}
							height={work.cover_image.height}
							className="h-full w-full object-cover"
						/>
						<div className="text-sm hover:underline md:text-base">
							<p>{work.title}</p>
							<p>{work.date}</p>
						</div>
					</Link>
				);
			})}
		</div>
	);
}
