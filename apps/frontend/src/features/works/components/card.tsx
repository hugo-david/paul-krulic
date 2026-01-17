import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/src/types/work";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

type WorkCardProps = {
	work: Work;
};

export function WorkCard({ work }: WorkCardProps) {
	return (
		<div className="flex w-full flex-col gap-2 md:w-80">
			<Link href={`/works/${work.documentId}`} className="flex flex-col gap-4">
				<div className="relative aspect-[4/3] w-full overflow-hidden">
					<Image
						src={getStrapiMediaUrl(work.cover_image.url)}
						alt={work.cover_image.alternativeText || work.title}
						fill
						sizes="(max-width: 768px) 100vw, 320px"
						className="object-cover object-center transition-transform duration-300 hover:scale-105"
					/>
				</div>
				<div>
					<h2 className="font-semibold text-primary-500">{work.title}</h2>
					<p className="text-primary-500">{work.date}</p>
				</div>
			</Link>
		</div>
	);
}
