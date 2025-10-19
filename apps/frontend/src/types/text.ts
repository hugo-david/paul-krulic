import type { StrapiBaseTypeResponse } from ".";

export type TextTypeResponse = StrapiBaseTypeResponse<{
	id: number;
	documentId: string;
	title: string;
	content: string;
	createdAt: Date;
	updatedAt: Date;
}>;

export type TextType = TextTypeResponse["data"];
