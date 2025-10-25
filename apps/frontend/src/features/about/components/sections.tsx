"use client";

import { useQuery } from "@tanstack/react-query";
import { AboutSectionText } from "@/features/about/components/text";
import { AboutSectionBiography } from "@/src/features/about/components/biography";
import { AboutSectionTextImageLeft } from "@/src/features/about/components/text-image-left";
import { AboutSectionTextImageRight } from "@/src/features/about/components/text-image-right";
import { aboutQueries } from "@/src/queries/about-query";

export function AboutPageSections() {
	const { data: about } = useQuery(aboutQueries.list());

	const biographySection = about?.data.section.filter(
		(s) => s.__component === "section.text-biography",
	);
	const textSections = about?.data.section.filter(
		(s) => s.__component === "section.text-only",
	);
	const textImgSections = about?.data.section.filter(
		(s) => s.__component === "section.text-image",
	);

	return (
		<div className="space-y-28">
			{biographySection && <AboutSectionBiography />}

			{textSections?.map((section) => (
				<AboutSectionText key={section.id} section={section} />
			))}

			{textImgSections?.map((section) =>
				section.image_position === "left" ? (
					<AboutSectionTextImageLeft key={section.id} section={section} />
				) : (
					<AboutSectionTextImageRight key={section.id} section={section} />
				),
			)}
		</div>
	);
}
