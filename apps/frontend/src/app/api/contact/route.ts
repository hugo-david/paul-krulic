import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ContactEmailTemplate } from "@/src/features/contact/components/template-email";
import { contactFormSchema } from "@/src/features/contact/utils/schema";

function getResend() {
	const key = process.env.RESEND_API_KEY;
	if (!key) throw new Error("RESEND_API_KEY is missing");
	return new Resend(key);
}

function getEmailInfo() {
	const from = process.env.EMAIL_FROM;
	const to = process.env.EMAIL_TO;

	if (!from || !to) {
		throw new Error("EMAIL_FROM or EMAIL_TO is missing");
	}

	return { from, to };
}

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const validatedData = contactFormSchema.parse(body);

		const resend = getResend();

		const { from, to } = getEmailInfo();

		const { data, error } = await resend.emails.send({
			from: `Paul Krulic <${from}>`,
			to: [to],
			replyTo: validatedData.email,
			subject: "Nouveau message via paul-krulic.com",
			text: `Nom: ${validatedData.full_name}\nEmail: ${validatedData.email}\nTéléphone: ${validatedData.phone}\nMessage: ${validatedData.message}`,
			react: ContactEmailTemplate(validatedData),
		});

		if (error) {
			return NextResponse.json({ error }, { status: error.statusCode || 500 });
		}

		return NextResponse.json({ data });
	} catch (err) {
		const message = err instanceof Error ? err.message : "Unknown error";
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
