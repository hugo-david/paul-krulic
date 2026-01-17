"use client";

import { useQuery } from "@tanstack/react-query";
import { div as MotionDiv } from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { workQueries } from "@/src/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export default function PinnedWorks() {
	const { data: works } = useQuery(workQueries.list());

	// first pinned work
	const pinned = works?.data
		.filter((work) => work?.pinnedAt)
		.sort(
			(a, b) => new Date(b.pinnedAt).getTime() - new Date(a.pinnedAt).getTime(),
		)[0];

	if (!pinned) return null;

	return (
		<MotionDiv
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 0.9, y: 0 }}
			transition={{
				duration: 0.5,
				ease: [0.25, 0.1, 0.25, 1],
			}}
			className="md:-mr-6 space-y-3"
		>
			<Link
				href={`/works/${pinned.documentId}`}
				className="group flex flex-col gap-4"
			>
				<div className="relative h-[60vh] w-full overflow-hidden">
					<Image
						src={getStrapiMediaUrl(pinned.cover_image.url)}
						alt="Paul Krulic"
						fill
						className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
					/>
				</div>

				<p className="text-primary-500 text-sm uppercase group-hover:underline group-hover:underline-offset-3 md:text-base">
					{pinned.title}
					<br />
					{pinned.date}
				</p>
			</Link>
		</MotionDiv>
	);
}
