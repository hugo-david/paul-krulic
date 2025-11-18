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
		defaultValues: {
			email: "hugodvd@outlook.com",
			full_name: "Hugo DAVID",
			message:
				"Bonjour, je me permets de vous contacter aujourd'hui pour vous présenter mon projet et discuter d'une éventuelle collaboration. J'ai pris connaissance de vos services et je suis très intéressé par votre expertise dans le domaine. Je souhaiterais obtenir plus d'informations concernant vos tarifs, vos délais de réalisation, ainsi que les différentes options que vous proposez. Mon projet nécessite une attention particulière et un accompagnement professionnel, c'est pourquoi je pense que votre entreprise pourrait être le partenaire idéal. Je reste à votre disposition pour échanger plus en détail sur ce sujet et répondre à toutes vos questions. Dans l'attente de votre retour, je vous remercie par avance pour le temps que vous consacrerez à l'étude de ma demande. Cordialement.",
			phone: "063893266",
		},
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
								full_name: value.full_name,
								email: value.email,
								phone: value.phone,
								message: value.message,
								is_consent_data_used: true,
							},
						},
					})
					.json();

				const emailResponse = await fetch("/api/contact", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(value),
				});

				console.log(emailResponse);

				if (!emailResponse.ok) {
					throw new Error("Erreur lors de l'envoi de l'email");
				}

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
