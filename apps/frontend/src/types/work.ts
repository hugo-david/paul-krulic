import type { StrapiImage } from "@/types/image";
import type { StrapiBaseTypeResponse } from "@/types/strapi";

export type WorksTypeResponse = StrapiBaseTypeResponse<Work[]>;
export type WorkTypeResponse = StrapiBaseTypeResponse<Work>;

export type WorkMenuTypeResponse = StrapiBaseTypeResponse<
	Pick<Work, "documentId" | "title">[]
>;

export type WorkHomeFilteredByType = StrapiBaseTypeResponse<
	Pick<Work, "cover_image" | "id" | "documentId" | "title" | "date">[]
>;

export type Work = {
	id: number;
	documentId: string;
	title: string;
	description: string;
	type: "sculptures" | "paintings" | "installation";
	date: string;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	isPinned: boolean;
	pinnedAt: Date;
	cover_image: StrapiImage;
	section: Section[];
	gallery: StrapiImage[];
};

export type Section =
	| TextSectionType
	| TextImageSectionType
	| PinnedSectionType;

export type TextSectionType = {
	__component: "section.text-only";
	id: number;
	title: string | null;
	content: string;
};

export type TextImageSectionType = {
	__component: "section.text-image";
	id: number;
	title: string | null;
	content: string;
	image_position: "left" | "right";
	image: StrapiImage;
};

export type PinnedSectionType = {
	__component: "section.pinned-section";
	id: number;
	content: string;
	exhibition_url: string | null;
	image: StrapiImage | null;
};
