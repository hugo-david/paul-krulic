import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ContactEmailTemplate } from "@/src/features/contact/components/template-email";
import { contactFormSchema } from "@/src/features/contact/utils/schema";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
	try {
		const body = await request.json();

		const validatedData = contactFormSchema.parse(body);

		const { data, error } = await resend.emails.send({
			from: "onboarding@resend.dev",
			to: ["hugodvd22@gmail.com"],
			replyTo: validatedData.email,
			subject: "Nouveau message via paul-krulic.com",
			text: `Nom: ${validatedData.full_name}\nEmail: ${validatedData.email}\nTéléphone: ${validatedData.phone}\nMessage: ${validatedData.message}`,
			react: ContactEmailTemplate(validatedData),
		});

		console.log(error);

		if (error) {
			return NextResponse.json(
				{ error: "Erreur lors de l'envoi de l'email" },
				{ status: 500 },
			);
		}

		return NextResponse.json({ success: true, data });
	} catch (error) {
		console.error("Erreur API contact:", error);
		return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
	}
}
