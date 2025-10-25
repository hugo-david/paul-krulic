"use client";
import { useQuery } from "@tanstack/react-query";
import { processor } from "@/src/libs/remark";
import { aboutQueries } from "@/src/queries/about-query";

export function AboutSectionBiography() {
	const { data } = useQuery(aboutQueries.list());

	const bio = data?.data.section.find(
		(s) => s.__component === "section.text-biography",
	);

	if (!bio?.content) return null;

	return (
		<div className="flex flex-col items-center justify-center">
			<div className="max-w-3xl space-y-6">
				<h2 className="text-center font-semibold text-lg">
					{bio.title || "Biographie"}
				</h2>
				<p
					className="markdown-content whitespace-pre-wrap text-justify text-sm"
					dangerouslySetInnerHTML={{
						__html: processor.processSync(bio?.content || ""),
					}}
				/>
			</div>
		</div>
	);
}
