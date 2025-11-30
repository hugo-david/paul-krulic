import type { StrapiImage } from "@/types/image";
import type { StrapiBaseTypeResponse } from "@/types/strapi";

export type ExhibitionShowTypeResponse = StrapiBaseTypeResponse<Exhibition>;

export type ExhibitionMenuTypeResponse = StrapiBaseTypeResponse<
	Pick<Exhibition, "documentId" | "title" | "createdAt">[]
>;

export type ExhibitionIndexType = StrapiBaseTypeResponse<
	Pick<
		Exhibition,
		"main_image" | "id" | "documentId" | "title" | "date" | "description"
	>[]
>;

export type Exhibition = {
	id: number;
	documentId: string;
	main_image: StrapiImage;
	title: string;
	date: string;
	description: string;
	content: string;
	exhibition_curator: string | null;
	artists: string | null;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	images: StrapiImage[];
};
