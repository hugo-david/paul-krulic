import type { AnyFormApi } from "@tanstack/react-form";
import { HTTPError } from "ky";
import { toast } from "sonner";
import {
	type ContactFormData,
	contactFormSchema,
} from "@/src/features/contact/utils/schema";
import { useAppForm } from "@/src/hooks/tanstack";
import { getApi } from "@/src/utils/api";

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
			const api = await getApi();

			try {
				await api
					.post("contact-messages", {
						json: {
							data: {
								full_name: value.name,
								email: value.email,
								phone: value.phone,
								message: value.message,
								is_consent_data_used: true,
							},
						},
					})
					.json();

				toast.success("Votre message a été envoyé avec succès !");
				formApi.reset();
			} catch (error) {
				if (error instanceof HTTPError) {
					if (error.response.status === 400 || error.response.status === 422) {
						toast.error(
							"Données invalides. Veuillez vérifier les informations saisies.",
						);
					} else if (error.response.status === 500) {
						toast.error(
							"Une erreur est survenue. Veuillez réessayer plus tard.",
						);
					} else {
						toast.error("Une erreur inattendue est survenue.");
					}
				} else {
					toast.error("Une erreur inattendue est survenue.");
				}
			}
		},
	});
}
