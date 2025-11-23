import type { StrapiBaseTypeResponse } from "./strapi";

export type CreateContactMessageResponse =
	StrapiBaseTypeResponse<ContactMessage>;

export type ContactMessage = {
	id: number;
	documentId: string;
	full_name: string;
	email: string;
	phone: string;
	message: string;
	is_consent_data_used: boolean;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
};
