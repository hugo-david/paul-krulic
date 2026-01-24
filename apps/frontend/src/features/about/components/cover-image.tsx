"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { Skeleton } from "@/src/components/ui/skeleton";
import { aboutQueries } from "@/src/queries/about-query";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function AboutCoverImage() {
	const { data: about, isPending } = useQuery(aboutQueries.list());

	if (isPending)
		return <Skeleton className="h-[66.67vh] w-full md:w-[calc(100%+1.5rem)]" />;

	return (
		<div className="md:-mr-6 relative h-[66.67vh] w-full md:w-[calc(100%+1.5rem)]">
			<Image
				src={getStrapiMediaUrl(about?.data.cover_image.url)}
				alt="Paul Krulic"
				fill
				className="object-cover"
			/>
		</div>
	);
}
