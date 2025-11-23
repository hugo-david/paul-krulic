import type { StrapiImage } from "@/src/types/image";
import type { StrapiBaseTypeResponse } from "@/src/types/strapi";

export type ContactResponseType = StrapiBaseTypeResponse<{
	id: number;
	documentId: string;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	left_image: StrapiImage;
	right_image: StrapiImage;
}>;
