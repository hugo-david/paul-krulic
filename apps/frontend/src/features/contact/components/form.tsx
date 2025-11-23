"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useContactForm } from "@/features/contact/hooks/use-form";
import { Field } from "@/src/components/ui/field";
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
		<div className="flex w-full flex-col items-stretch gap-4 md:h-[450px] md:flex-row">
			{/* Left img */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<div className="hidden flex-1 md:flex">
					<Image
						src={
							(process.env.NEXT_PUBLIC_BASE_API_URL || "") +
							contact?.data.left_image.url
						}
						alt={contact?.data.left_image.name || "Contact Image"}
						width={700}
						height={900}
						className="h-full w-full object-cover"
					/>
				</div>
			)}

			{/* form */}
			<form
				onSubmit={handleSubmit}
				noValidate
				className="flex w-full flex-1 flex-col gap-4 px-4 md:flex-3 md:px-0"
			>
				<form.AppField
					name="full_name"
					children={(field) => (
						<Field invalid={!field.state.meta.isValid}>
							<field.Input placeholder="Votre nom*" />
							<Field.Error field={field} />
						</Field>
					)}
				/>

				<form.AppField
					name="email"
					children={(field) => (
						<Field invalid={!field.state.meta.isValid}>
							<field.Input placeholder="Votre email*" />
							<Field.Error field={field} />
						</Field>
					)}
				/>

				<form.AppField
					name="phone"
					children={(field) => (
						<Field invalid={!field.state.meta.isValid}>
							<field.Input placeholder="Votre numéro de téléphone" />
							<Field.Error field={field} />
						</Field>
					)}
				/>

				<form.AppField
					name="message"
					children={(field) => (
						<Field invalid={!field.state.meta.isValid}>
							<field.Textarea
								placeholder="Votre message*"
								aria-invalid={!field.state.meta.isValid}
							/>
							<Field.Error field={field} />
						</Field>
					)}
				/>

				<div className="mt-auto ml-auto">
					<form.AppForm>
						<form.SubscribeButton label="Envoyer" />
					</form.AppForm>
				</div>
			</form>

			{/* right img */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<div className="hidden flex-1 md:flex">
					<Image
						src={getStrapiMediaUrl(contact?.data.right_image.url)}
						alt={contact?.data.right_image.name || "Contact Image"}
						width={700}
						height={900}
						className="h-full w-full object-cover"
					/>
				</div>
			)}
		</div>
	);
}
