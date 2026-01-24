"use client";

import { useQuery } from "@tanstack/react-query";
import { WorkCoverImage } from "@/features/works/components/cover-image";
import { WorkGallery } from "@/features/works/components/gallery";
import { WorkPinnedSection } from "@/features/works/components/pinned-section";
import { WorkSectionTextImageLeft } from "@/features/works/components/text-image-left";
import { WorkSectionTextImageRight } from "@/features/works/components/text-image-right";
import { WorkSectionTextOnly } from "@/features/works/components/text-only";
import { workQueries } from "@/src/queries/work/queries";
import type { PinnedSectionType } from "@/src/types/work";

export function ShowWork({ workId }: { workId: string }) {
	const { data: work } = useQuery(workQueries.show({ workId }));

	// Séparer les sections pinned des autres sections
	const pinnedSections = work?.data?.section?.filter(
		(section): section is PinnedSectionType =>
			section.__component === "section.pinned-section",
	);
	const otherSections = work?.data?.section?.filter(
		(section) => section.__component !== "section.pinned-section",
	);

	return (
		<div className="space-y-5 md:space-y-20">
			<WorkCoverImage workId={workId} />

			{/* global info only available on mobile */}
			<div className="space-y-4 bg-neutral-100 p-6 md:hidden">
				<h1 className="font-semibold text-2xl uppercase">{work?.data.title}</h1>
				<p className="text-sm">{work?.data.date}</p>
				<p className="text-sm">{work?.data.description}</p>
			</div>

			<div className="space-y-12 md:mt-12 md:space-y-20">
				{otherSections?.map((section) => {
					if (section.__component === "section.text-only") {
						return <WorkSectionTextOnly key={section.id} section={section} />;
					}

					if (section.__component === "section.text-image") {
						if (section.image_position === "left") {
							return (
								<WorkSectionTextImageLeft key={section.id} section={section} />
							);
						}
						return (
							<WorkSectionTextImageRight key={section.id} section={section} />
						);
					}

					return null;
				})}
			</div>

			{/* Sections pinned toujours au-dessus de la galerie */}
			{pinnedSections?.map((section) => (
				<WorkPinnedSection key={section.id} section={section} />
			))}

			<WorkGallery workId={workId} />
		</div>
	);
}
