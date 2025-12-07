"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { exhibitionQueries } from "@/queries/exhibition-query";
import { Skeleton } from "@/src/components/ui/skeleton";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function ExhibitionComponent({
	exhibitionId,
}: {
	exhibitionId: string;
}) {
	const { data: exhibition, isPending: isPendingExhibition } = useQuery(
		exhibitionQueries.show({ documentId: exhibitionId }),
	);

	const mainPicture = exhibition?.data.main_picture;
	const images = exhibition?.data.images?.slice(0, 2);
	const remainingImages = exhibition?.data.images?.slice(2);

	return (
		<div className="w-full space-y-11 py-6">
			{mainPicture && (
				<div className="relative h-80 w-full md:w-1/3">
					<Image
						src={getStrapiMediaUrl(mainPicture.url)}
						alt={mainPicture.alternativeText || exhibition.data.title}
						fill
						className="object-cover"
						sizes="33vw"
					/>
				</div>
			)}

			{isPendingExhibition ? (
				<Skeleton />
			) : (
				<div className="space-y-2 md:w-2/4">
					<h1 className="font-semibold text-lg">{exhibition?.data.title}</h1>
					<p className="text-sm">{exhibition?.data.date}</p>
					<p className="text-sm">{exhibition?.data.description}</p>
				</div>
			)}

			{images && images.length > 0 && (
				<div className="flex flex-col gap-16 md:flex-row">
					{images.map((image) => (
						<div key={image.id} className="relative h-80 w-full md:w-1/2">
							<Image
								src={getStrapiMediaUrl(image.url)}
								alt={image.alternativeText || ""}
								fill
								className="object-cover"
								sizes="(max-width: 768px) 100vw, 50vw"
							/>
						</div>
					))}
				</div>
			)}

			{!isPendingExhibition && exhibition?.data.content && (
				<div className="space-y-6 text-sm">
					<p className="max-w-5xl whitespace-pre-line">
						{exhibition.data.content}
					</p>

					{exhibition.data.exhibition_curator && (
						<div>
							<p className="font-bold">Commissaire d'exposition</p>
							<p>{exhibition.data.exhibition_curator}</p>
						</div>
					)}

					{exhibition.data.artists && (
						<div>
							<p className="font-bold">Artistes présents</p>
							<div className="flex flex-col italic">
								{exhibition.data.artists.split(",").map((artist) => {
									const trimmedArtist = artist.trim();
									return <span key={trimmedArtist}>{trimmedArtist}</span>;
								})}
							</div>
						</div>
					)}
				</div>
			)}

			{remainingImages && remainingImages.length > 0 && (
				<div className="flex flex-wrap gap-16">
					{remainingImages.map((image) => (
						<div key={image.id} className="relative h-80 w-full md:w-1/3">
							<Image
								src={getStrapiMediaUrl(image.url)}
								alt={image.alternativeText || ""}
								fill
								className="object-cover"
								sizes="(max-width: 768px) 100vw, 33vw"
							/>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
