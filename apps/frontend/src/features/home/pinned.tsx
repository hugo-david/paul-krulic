"use client";

import { useQuery } from "@tanstack/react-query";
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
		<Link href={`/works/${pinned.documentId}`} className="md:-mr-6 space-y-3">
			<Image
				src={getStrapiMediaUrl(pinned.cover_image.url)}
				alt="Paul Krulic"
				width={1200}
				height={400}
				className="h-auto max-h-[500px] w-full object-cover"
			/>
			<div className="flex gap-4 text-sm md:text-base">
				<p className="text-primary-500 uppercase hover:underline">
					{pinned.title}
				</p>
				<p className="text-primary-500 uppercase hover:underline">
					{pinned.date}
				</p>
			</div>
		</Link>
	);
}
