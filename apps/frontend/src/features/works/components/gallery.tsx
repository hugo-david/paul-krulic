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
				opts={{ loop: true }}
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
							<div className="flex h-[600px] items-center justify-center">
								<Image
									src={getStrapiMediaUrl(image.url)}
									alt={image.alternativeText || work.data.title}
									width={image.width}
									height={image.height}
									className="max-h-full w-auto object-contain"
								/>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>

				<div className="mt-4 flex items-center justify-center gap-4">
					<CarouselPrevious className="static h-auto w-auto translate-x-0 translate-y-0 border-0 bg-transparent p-0 text-gray-400 hover:bg-transparent hover:text-black" />
					<div className="text-center text-gray-400 text-sm">
						<span className="text-black">{current}</span> / {count}
					</div>
					<CarouselNext className="static h-auto w-auto translate-x-0 translate-y-0 border-0 bg-transparent p-0 text-gray-400 hover:bg-transparent hover:text-black" />
				</div>
			</Carousel>
		</div>
	);
}
