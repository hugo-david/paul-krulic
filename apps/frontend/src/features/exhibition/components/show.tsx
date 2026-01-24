"use client";

import { useQuery } from "@tanstack/react-query";
import { div as MotionDiv } from "motion/react-m";
import Image from "next/image";
import { exhibitionQueries } from "@/queries/exhibition-query";
import { Skeleton } from "@/src/components/ui/skeleton";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export const cardVariant = {
	closed: { opacity: 0, scale: 0.95, y: 20 },
	open: { opacity: 0.9, scale: 1, y: 0 },
};

export function ExhibitionComponent({
	exhibitionId,
}: {
	exhibitionId: string;
}) {
	const { data: exhibition, isPending: isPendingExhibition } = useQuery(
		exhibitionQueries.show({ documentId: exhibitionId }),
	);

	const mainPicture = exhibition?.data.main_picture;
	const images = exhibition?.data.images;

	return (
		<div className="w-full space-y-11 py-6">
			<div className="flex flex-wrap gap-16">
				<div className="w-full md:w-[calc(50%-2rem)]">
					{mainPicture && (
						<MotionDiv
							variants={cardVariant}
							initial="closed"
							animate="open"
							transition={{
								duration: 0.2,
								ease: [0.25, 0.1, 0.25, 1],
							}}
							className="relative h-80 w-full"
						>
							<Image
								src={getStrapiMediaUrl(mainPicture.url)}
								alt={mainPicture.alternativeText || exhibition.data.title}
								fill
								className="object-cover"
								sizes="(max-width: 768px) 100vw, 50vw"
							/>
						</MotionDiv>
					)}

					{isPendingExhibition ? (
						<Skeleton />
					) : (
						<div className="mt-12 space-y-2">
							<h1 className="font-semibold text-2xl uppercase">
								{exhibition?.data.title}
							</h1>
							<p className="text-sm">{exhibition?.data.date}</p>
							<p className="text-sm">{exhibition?.data.description}</p>

							{exhibition?.data.exhibition_curator && (
								<div className="pt-4">
									<p className="font-bold text-sm">Commissaire d'exposition</p>
									<p className="text-sm">
										{exhibition.data.exhibition_curator}
									</p>
								</div>
							)}

							{exhibition?.data.artists && (
								<div>
									<p className="pt-4 font-bold text-sm">Artistes présents</p>
									<div className="flex flex-col text-sm">
										{exhibition.data.artists.split(",").map((artist) => {
											const trimmedArtist = artist.trim();
											return <span key={trimmedArtist}>{trimmedArtist}</span>;
										})}
									</div>
								</div>
							)}
						</div>
					)}
				</div>

				{!isPendingExhibition && exhibition?.data.content && (
					<div className="w-full space-y-6 text-sm md:w-[calc(50%-2rem)]">
						<p className="whitespace-pre-line">{exhibition.data.content}</p>
					</div>
				)}
			</div>

			{images && images.length > 0 && (
				<div className="flex flex-wrap gap-16">
					{images.map((image, index) => (
						<MotionDiv
							key={image.id}
							variants={cardVariant}
							initial="closed"
							animate="open"
							transition={{
								duration: 0.2,
								ease: [0.25, 0.1, 0.25, 1],
								delay: index * 0.1,
							}}
							className="relative h-80 w-full md:w-[calc(50%-2rem)]"
						>
							<Image
								src={getStrapiMediaUrl(image.url)}
								alt={image.alternativeText || ""}
								fill
								className="object-cover"
								sizes="(max-width: 768px) 100vw, 50vw"
							/>
						</MotionDiv>
					))}
				</div>
			)}
		</div>
	);
}
