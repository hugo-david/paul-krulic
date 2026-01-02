"use client";

import { useQuery } from "@tanstack/react-query";
import { aboutQueries } from "@/queries/about-query";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function CvPortfolio() {
	const { data: about } = useQuery(aboutQueries.list());

	const cvUrl = getStrapiMediaUrl(about?.data?.cv?.url);
	const portfolioUrl = getStrapiMediaUrl(about?.data?.portfolio?.url);

	return (
		<div className="flex items-center gap-8">
			{cvUrl && (
				<a
					href={cvUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="border border-primary-500 px-6 py-3 font-medium text-sm hover:underline"
				>
					Télécharger mon CV
				</a>
			)}

			{portfolioUrl && (
				<a
					href={portfolioUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="font-medium text-sm underline transition-opacity hover:opacity-70"
				>
					Télécharger mon portofolio
				</a>
			)}
		</div>
	);
}
