"use client";
import { useQuery } from "@tanstack/react-query";
import { processor } from "@/src/libs/remark";
import { aboutQueries } from "@/src/queries/about-query";

export function AboutSectionBiography() {
	const { data } = useQuery(aboutQueries.list());

	const bio = data?.data.section.find(
		(s) => s.__component === "section.text-only",
	);

	if (!bio?.content) return null;

	return (
		<div className="justify-end-end flex flex-col md:w-3/4">
			<div className="space-y-6">
				<h2 className="font-semibold text-xl">{bio.title || "Biographie"}</h2>
				<p
					className="markdown-content whitespace-pre-wrap text-sm"
					dangerouslySetInnerHTML={{
						__html: processor.processSync(bio?.content || ""),
					}}
				/>
			</div>
		</div>
	);
}
