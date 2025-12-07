import Image from "next/image";
import Link from "next/link";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";
import type { ExhibitionIndexType } from "@/types/exhibitions";

type ExhibitionCardProps = {
	exhibition: ExhibitionIndexType["data"][number];
};

export function ExhibitionCard({ exhibition }: ExhibitionCardProps) {
	return (
		<div className="flex w-full flex-col gap-2 md:w-80">
			{exhibition.main_picture && (
				<Link href={`/exhibitions/${exhibition.documentId}`}>
					<div className="relative aspect-[4/3] w-full overflow-hidden">
						<Image
							src={getStrapiMediaUrl(exhibition.main_picture.url)}
							alt={exhibition.main_picture.alternativeText || exhibition.title}
							fill
							className="object-cover"
							sizes="(max-width: 768px) 100vw, 320px"
						/>
					</div>
				</Link>
			)}
			<Link href={`/texts/${exhibition.documentId}`} className="space-y-1.5">
				<h2 className="font-semibold text-primary-500">{exhibition.title}</h2>
				<p className="text-primary-500 text-sm">{exhibition.description}</p>
			</Link>
		</div>
	);
}
