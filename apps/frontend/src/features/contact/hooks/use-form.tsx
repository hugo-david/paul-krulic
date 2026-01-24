import type { AnyFormApi } from "@tanstack/react-form";
import ky, { HTTPError } from "ky";
import { toast } from "sonner";
import {
	type ContactFormData,
	contactFormSchema,
} from "@/src/features/contact/utils/schema";
import { useAppForm } from "@/src/libs/tanstack-form";

export function useContactForm() {
	return useAppForm({
		validators: {
			onSubmit: contactFormSchema,
		},
		onSubmit: async ({
			value,
			formApi,
		}: {
			value: ContactFormData;
			formApi: AnyFormApi;
		}) => {
			try {
				// sending strapi via api routes
				await ky
					.post("/api/contact-messages", {
						json: {
							data: {
								full_name: value.full_name,
								email: value.email,
								phone: value.phone,
								message: value.message,
								is_consent_data_used: true,
							},
						},
					})
					.json();

				// sending email
				await ky
					.post("/api/contact", {
						json: {
							full_name: value.full_name,
							email: value.email,
							phone: value.phone,
							message: value.message,
							is_consent_data_used: true,
						},
					})
					.json<{ data: { id: string } }>();

				toast.success("Votre message a été envoyé avec succès !");
				formApi.reset();
			} catch (error) {
				if (error instanceof HTTPError) {
					switch (error.response.status) {
						case 400:
						case 422:
							toast.error(
								"Données invalides. Veuillez vérifier les informations saisies.",
							);
							break;

						case 500:
							toast.error(
								"Une erreur est survenue. Veuillez réessayer plus tard.",
							);
							break;
						default:
							toast.error("Une erreur inattendue est survenue.");
							break;
					}
				} else {
					toast.error("Une erreur inattendue est survenue.");
				}
			}
		},
	});
}
