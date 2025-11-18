import z from "zod";

export const contactFormSchema = z.object({
	full_name: z.string("Nom est requis").nonempty(),
	email: z.email("Un email valide est requis").nonempty(),
	phone: z
		.string()
		.regex(/^\+?[\d\s\-()]+$/, "Le format du numéro de téléphone est invalide")
		.optional(),
	message: z.string("Message est requis").nonempty(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
