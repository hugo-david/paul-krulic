import type { StrapiImage } from "@/src/types/image";

export type AboutType = {
	data: {
		id: number;
		documentId: string;
		createdAt: string;
		updatedAt: string;
		publishedAt: string;
		cover_image: {
			id: number;
			documentId: string;
			url: string;
		};
		section: Section[];
		cv: {
			id: number;
			documentId: string;
			url: string;
			name: string;
			mime: string;
		} | null;
		portfolio: {
			id: number;
			documentId: string;
			url: string;
			name: string;
			mime: string;
		} | null;
	};
};

export type Section =
	| TextSectionType<"section.text-only">
	| TextImageSectionType;

export type TextSectionType<TComponent extends SectionComponentsEnum> = {
	__component: TComponent;
	id: number;
	title: string;
	content: string;
};

export type TextImageSectionType = {
	__component: "section.text-image";
	id: number;
	title: string;
	content: string;
	image_position: "left" | "right";
	image: StrapiImage;
};

type SectionComponentsEnum = "section.text-only" | "section.text-biography";
