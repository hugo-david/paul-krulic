"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { workQueries } from "@/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function WorkGallery({ workId }: { workId: string }) {
	const { data: work } = useQuery(workQueries.show({ workId }));
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);

	if (!work?.data?.gallery || work.data.gallery.length === 0) return null;

	return (
		<div className="space-y-8">
			<h2 className="text-center font-semibold text-xl uppercase md:text-2xl">
				Galerie
			</h2>

			<Carousel
				setApi={(api) => {
					if (api) {
						setCount(api.scrollSnapList().length);
						setCurrent(api.selectedScrollSnap() + 1);
						api.on("select", () => {
							setCurrent(api.selectedScrollSnap() + 1);
						});
					}
				}}
				className="w-full"
			>
				<CarouselContent>
					{work.data.gallery.map((image) => (
						<CarouselItem key={image.id}>
							<div className="flex items-center justify-center">
								<Image
									src={getStrapiMediaUrl(image.url)}
									alt={image.alternativeText || work.data.title}
									width={image.width}
									height={image.height}
									className="max-h-[600px] w-auto object-contain"
								/>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>

				<div className="mt-4 flex items-center justify-center gap-4">
					<CarouselPrevious className="static h-auto w-auto translate-x-0 translate-y-0 border-0 bg-transparent p-0 hover:bg-transparent" />
					<div className="text-center text-sm">
						{current} / {count}
					</div>
					<CarouselNext className="static h-auto w-auto translate-x-0 translate-y-0 border-0 bg-transparent p-0 hover:bg-transparent" />
				</div>
			</Carousel>
		</div>
	);
}
