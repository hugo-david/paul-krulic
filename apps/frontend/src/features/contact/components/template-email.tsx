import {
	Body,
	Container,
	Head,
	Heading,
	Html,
	Img,
	Preview,
	Section,
	Tailwind,
	Text,
} from "@react-email/components";

type ContactEmailTemplateProps = {
	full_name: string;
	email: string;
	phone?: string | undefined;
	message: string;
};

export function ContactEmailTemplate(payload: ContactEmailTemplateProps) {
	const { full_name, email, phone, message } = payload;

	return (
		<Html lang="en">
			<Head />
			<Tailwind>
				<Body className="mx-auto my-0 bg-white">
					<Preview>Nouveau message via paul-krulic.com</Preview>
					<Container className="mx-auto my-0 bg-white px-8 py-6">
						<Section className="mt-8">
							<Img
								src={`${process.env.NEXT_PUBLIC_BASE_URL}/image/logo.webp`}
								width="135"
								height="37.5"
								alt="Paul Krulic"
							/>
						</Section>
						<Heading className="mx-0 my-8 p-0 font-bold text-4xl text-secondary-500 leading-10">
							Nouveau message de {full_name}
						</Heading>
						<Text className="mb-7.5 text-xl">Bonjour Paul,</Text>
						<Text className="mb-7.5 text-xl">
							{full_name} t'a envoyé un mail via {email}{" "}
							{phone ? `(${phone})` : ""}
						</Text>

						<Section className="mb-7 rounded bg-[rgb(245,244,245)] px-2.5 py-10">
							<Text className="text-center align-middle text-xl leading-6">
								{message}
							</Text>
						</Section>

						<Text className="text-black text-xl leading-6">
							Tu peux le contacter directement en réponse de ce mail.
						</Text>
						<Text className="text-black text-xl leading-6">
							A très bientôt.
						</Text>
					</Container>
				</Body>
			</Tailwind>
		</Html>
	);
}
