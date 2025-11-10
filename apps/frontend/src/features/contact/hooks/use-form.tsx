import { isKyError } from "ky";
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
		onSubmit: async ({ value }: { value: ContactFormData }) => {
			const api = await getApi();

			try {
				const response = await api
					.post("contact-messages", {
						json: {
							data: {
								full_name1: value.name,
								email: value.email,
								phone: value.phone,
								message: value.message,
								is_consent_data_used: true,
							},
						},
					})
					.json();

				console.log("Contact form submitted successfully:", response);
			} catch (error) {
				if (isKyError(error)) {
					console.log("here here error !!!");
					// it means to work well with ky errors
				}
			}
		},
	});
}
