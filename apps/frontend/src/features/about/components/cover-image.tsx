"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { aboutQueries } from "@/src/queries/about-query";

export function AboutCoverImage() {
	const { data: about } = useQuery(aboutQueries.list());
	return (
		<div className="md:-mr-6">
			<Image
				src={`${process.env.NEXT_PUBLIC_BASE_API_URL}${about?.data.cover_image.url}`}
				alt="Paul Krulic"
				width={1200}
				height={400}
				className="h-auto w-full"
			/>
		</div>
	);
}
