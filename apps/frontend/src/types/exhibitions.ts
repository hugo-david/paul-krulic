import type { StrapiImage } from "@/types/image";
import type { StrapiBaseTypeResponse } from "@/types/strapi";

export type ExhibitionTypeResponse = StrapiBaseTypeResponse<Exhibition[]>;

export type WorkMenuTypeResponse = StrapiBaseTypeResponse<
	Pick<Exhibition, "documentId" | "title">[]
>;

export type ExhibitionCardType = StrapiBaseTypeResponse<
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
