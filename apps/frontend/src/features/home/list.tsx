"use client";

import { useQuery } from "@tanstack/react-query";
import { AnimatePresence } from "motion/react";
import { div as MotionDiv } from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { Loader } from "@/components/ui/loader";
import { FILTER_VALUES } from "@/features/home/filters";
import { workQueries } from "@/src/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export const cardVariant = {
	closed: { opacity: 0, scale: 0.95, y: 20 },
	open: { opacity: 0.9, scale: 1, y: 0 },
};

export function HomeWorkList() {
	const [workType] = useQueryState(
		"workType",
		parseAsStringEnum<(typeof FILTER_VALUES)[number]>([
			...FILTER_VALUES,
		]).withDefault(""),
	);

	const { data: works, isLoading } = useQuery(
		workQueries["by-work-type"](workType),
	);

	if (isLoading) {
		return (
			<div className="flex min-h-96 items-center justify-center">
				<div className="flex flex-col items-center gap-4">
					<Loader />
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-wrap gap-8 md:gap-28">
			<AnimatePresence mode="popLayout">
				{works?.data.map((work, index) => {
					// Repeats every 3 items
					const positionInPattern = index % 3;

					if (positionInPattern === 0 || positionInPattern === 1) {
						return (
							<MotionDiv
								key={work.documentId}
								layout
								variants={cardVariant}
								initial={"closed"}
								animate={"open"}
								exit={"closed"}
								transition={{
									duration: 0.2,
									ease: [0.25, 0.1, 0.25, 1],
									layout: { duration: 0.3 },
								}}
								className="aspect-[16/9] w-full md:aspect-[4/3] md:w-[calc(50%-3.5rem)]"
							>
								<Link
									href={`/works/${work.documentId}`}
									className="flex h-full flex-col gap-4"
								>
									<Image
										src={getStrapiMediaUrl(work.cover_image.url)}
										alt={work.title}
										width={work.cover_image.width}
										height={work.cover_image.height}
										className="h-full w-full object-cover"
									/>
									<p className="text-sm uppercase hover:underline md:text-base">
										{work.title}
										<br />
										{work.date}
									</p>
								</Link>
							</MotionDiv>
						);
					}

					// Full width image
					return (
						<MotionDiv
							key={work.documentId}
							layout
							variants={cardVariant}
							initial={"closed"}
							animate={"open"}
							exit={"closed"}
							transition={{
								duration: 0.2,
								ease: [0.25, 0.1, 0.25, 1],
								layout: { duration: 0.3 },
							}}
							className="aspect-[21/9] w-full"
						>
							<Link
								href={`/works/${work.documentId}`}
								className="flex h-full flex-col gap-4"
							>
								<Image
									src={getStrapiMediaUrl(work.cover_image.url)}
									alt={work.title}
									width={work.cover_image.width}
									height={work.cover_image.height}
									className="h-full w-full object-cover"
								/>
								<p className="text-sm uppercase hover:underline md:text-base">
									{work.title}
									<br />
									{work.date}
								</p>
							</Link>
						</MotionDiv>
					);
				})}
			</AnimatePresence>
		</div>
	);
}
