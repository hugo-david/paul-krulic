import type { StrapiBaseTypeResponse } from "./strapi";

export type TextsTypeResponse = StrapiBaseTypeResponse<Array<TextType>>;
export type TextTypeResponse = StrapiBaseTypeResponse<TextType>;

export type TextType = {
	id: number;
	documentId: string;
	title: string;
	content: string;
	description: string;
	createdAt: Date;
	updatedAt: Date;
};
