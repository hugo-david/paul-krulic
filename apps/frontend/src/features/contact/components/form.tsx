"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useContactForm } from "@/features/contact/hooks/use-form";
import { Skeleton } from "@/src/components/ui/skeleton";
import { contactQueries } from "@/src/queries/contact/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";

export function ContactForm() {
	const { data: contact, isPending } = useQuery(contactQueries.list());
	const form = useContactForm();

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		form.handleSubmit();
	};

	return (
		<div
			className="flex w-full flex-col items-stretch gap-4 md:h-[450px] md:flex-row"
			id="contact-form"
		>
			{/* Left img */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<div className="hidden flex-1 md:flex">
					<Image
						src={getStrapiMediaUrl(contact?.data.left_image.url)}
						alt={contact?.data.left_image.name || "Contact Image"}
						width={700}
						height={900}
						className="h-full w-full object-cover"
					/>
				</div>
			)}

			<form
				onSubmit={handleSubmit}
				noValidate
				className="flex w-full flex-1 flex-col gap-4 px-4 md:flex-3 md:px-0"
			>
				<form.AppField
					name="full_name"
					children={(field) => <field.Textfield placeholder="Votre nom*" />}
				/>

				<form.AppField
					name="email"
					children={(field) => <field.Textfield placeholder="Votre email*" />}
				/>

				<form.AppField
					name="phone"
					children={(field) => (
						<field.Textfield placeholder="Votre numéro de téléphone" />
					)}
				/>

				<form.AppField
					name="message"
					children={(field) => (
						<field.TextAreaField
							placeholder="Votre message*"
							aria-invalid={!field.state.meta.isValid}
						/>
					)}
				/>

				<div className="mt-auto ml-auto">
					<form.AppForm>
						<form.SubmitButton label="Envoyer" />
					</form.AppForm>
				</div>
			</form>

			{/* right img */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<a
					href="https://www.instagram.com/paulkrulic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
					target="_blank"
					rel="noopener noreferrer"
					className="hidden flex-1 overflow-hidden md:flex"
				>
					<Image
						src={getStrapiMediaUrl(contact?.data.right_image.url)}
						alt={contact?.data.right_image.name || "Contact Image"}
						width={700}
						height={900}
						className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-105"
					/>
				</a>
			)}
		</div>
	);
}
