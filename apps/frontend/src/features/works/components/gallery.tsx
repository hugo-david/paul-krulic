"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { workQueries } from "@/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkGallery({ workId }: { workId: string }) {
	const { data: work } = useQuery(workQueries.show({ workId }));

	if (!work?.data?.gallery || work.data.gallery.length === 0) return null;

	return (
		<div className="space-y-8 px-4">
			<h2 className="text-center font-semibold text-xl uppercase md:text-2xl">
				Galerie
			</h2>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{work.data.gallery.map((image) => (
					<div key={image.id} className="relative h-64 w-full md:h-80">
						<Image
							src={getStrapiMediaUrl(image.url)}
							alt={image.alternativeText || work.data.title}
							fill
							className="object-cover"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						/>
					</div>
				))}
			</div>
		</div>
	);
}
