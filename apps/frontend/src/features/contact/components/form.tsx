"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { contactFormSchema } from "@/features/contact/utils/schema";
import { Field } from "@/src/components/ui/field";
import { Skeleton } from "@/src/components/ui/skeleton";
import { useAppForm } from "@/src/hooks/tanstack";
import { contactQueries } from "@/src/queries/contact/queries";

export function ContactForm() {
	const { data: contact, isPending } = useQuery(contactQueries.list());
	console.log(contact);

	// @TODO: separate form logic from component
	const form = useAppForm({
		validators: {
			onSubmit: contactFormSchema,
		},
		onSubmit: ({ value }) => {
			console.log(value);
			// @TODO:
			// Save in database
			// Send email notification
		},
	});

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		form.handleSubmit();
	};

	return (
		<div className="flex items-stretch gap-4 md:h-[450px]">
			{/* Image gauche */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<div className="flex-1">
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

			{/* Formulaire */}
			<form
				onSubmit={handleSubmit}
				noValidate
				className="flex flex-[2] flex-col gap-4"
			>
				<form.AppField
					name="name"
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

			{/* Image droite */}
			{isPending ? (
				<Skeleton className="flex-1" />
			) : (
				<div className="flex-1">
					<Image
						src={
							(process.env.NEXT_PUBLIC_BASE_API_URL || "") +
							contact?.data.right_image.url
						}
						alt={contact?.data.right_image.name || "Contact Image"}
						width={contact?.data.right_image.width}
						height={contact?.data.right_image.height}
						className="h-full w-full object-cover"
					/>
				</div>
			)}
		</div>
	);
}
