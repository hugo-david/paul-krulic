"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { workQueries } from "@/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkCoverImage({ workId }: { workId: string }) {
	const { data: work } = useQuery(workQueries.show({ workId }));

	if (!work?.data) return null;

	return (
		<div className="-mx-3 md:-mr-6 relative h-[400px] w-auto md:ml-0 md:h-[500px]">
			<Image
				src={getStrapiMediaUrl(work.data.cover_image.url)}
				alt={work.data.title}
				fill
				className="object-cover"
				sizes="100vw"
				priority
			/>

			<div className="absolute right-10 bottom-0 hidden bg-white p-8 md:block md:max-w-md">
				<div className="space-y-4">
					<h1 className="font-semibold text-2xl uppercase md:text-3xl">
						{work.data.title}
					</h1>
					<p className="text-sm">{work.data.date}</p>
					<p className="text-sm">{work.data.description}</p>
				</div>
			</div>
		</div>
	);
}
