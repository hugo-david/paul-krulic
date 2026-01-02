"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { aboutQueries } from "@/queries/about-query";

export function CvPortfolio() {
	const { data: about } = useQuery(aboutQueries.list());

	const cvUrl = about?.data?.cv?.url;
	const portfolioUrl = about?.data?.portfolio?.url;

	return (
		<div className="flex items-center gap-8">
			{cvUrl && (
				<Link
					href={cvUrl}
					download
					className="border border-primary-500 px-6 py-3 font-medium text-sm hover:underline"
				>
					Télécharger mon CV
				</Link>
			)}

			{portfolioUrl && (
				<Link
					href={portfolioUrl}
					download
					className="font-medium text-sm underline transition-opacity hover:opacity-70"
				>
					Télécharger mon portofolio
				</Link>
			)}
		</div>
	);
}
