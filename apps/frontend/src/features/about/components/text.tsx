import { processor } from "@/src/libs/remark";
import type { Section } from "@/src/types/about";

type AboutSectionTextProps = {
	section: Section;
};

export function AboutSectionText({ section }: AboutSectionTextProps) {
	if (!section.content) return null;

	return (
		<div className="flex flex-col items-center justify-center">
			<div className="max-w-3xl space-y-6">
				<h2 className="text-center font-semibold text-lg">
					{section.title || "Biographie"}
				</h2>
				<p
					className="markdown-content whitespace-pre-wrap text-justify text-sm"
					dangerouslySetInnerHTML={{
						__html: processor.processSync(section.content || ""),
					}}
				/>
			</div>
		</div>
	);
}
