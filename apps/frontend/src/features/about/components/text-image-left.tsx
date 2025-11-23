import Image from "next/image";
import { processor } from "@/src/libs/remark";
import type { TextImageSectionType } from "@/src/types/about";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

type Props = {
	section: TextImageSectionType;
};

export function AboutSectionTextImageLeft({ section }: Props) {
	return (
		<div className="flex">
			<div
				className="flex max-w-3xl flex-col gap-10 md:flex-row"
				style={{ maxWidth: "calc(768px + (100% - 768px) / 2)" }}
			>
				<Image
					src={getStrapiMediaUrl(section.image.url)}
					alt={section.image.name}
					width={section.image.width}
					height={section.image.height}
					className="w-full object-cover md:w-1/2"
				/>

				<div className="flex flex-col space-y-6 md:w-1/2">
					<h2 className="font-semibold text-xl">{section.title}</h2>
					<p
						className="markdown-content whitespace-pre-wrap text-justify text-sm"
						dangerouslySetInnerHTML={{
							__html: processor.processSync(section?.content || ""),
						}}
					/>
				</div>
			</div>
		</div>
	);
}
