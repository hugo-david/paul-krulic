"use client";

import { contactFormSchema } from "@/features/contact/utils/schema";
import { Field } from "@/src/components/ui/field";
import { useAppForm } from "@/src/hooks/tanstack";

export function ContactForm() {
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
		<>
			{/* TODO ADD PHOTO UPLOAD FIELD */}
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
				<form.AppField
					name="name"
					children={(field) => (
						<Field invalid={!field.state.meta.isValid}>
							<field.Input placeholder="Votre nom*" />
							<Field.Error field={field} />
						</Field>
					)}
				/>

				<Field>
					<form.AppField
						name="email"
						children={(field) => (
							<Field invalid={!field.state.meta.isValid}>
								<field.Input placeholder="Votre email*" />
								<Field.Error field={field} />
							</Field>
						)}
					/>
				</Field>
				<Field>
					<form.AppField
						name="phone"
						children={(field) => (
							<Field invalid={!field.state.meta.isValid}>
								<field.Input placeholder="Votre numéro de téléphone" />
								<Field.Error field={field} />
							</Field>
						)}
					/>
				</Field>
				<Field>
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
				</Field>
				<div className="ml-auto">
					<form.AppForm>
						<form.SubscribeButton label="Envoyer" />
					</form.AppForm>
				</div>
			</form>
			{/* TODO ADD PHOTO UPLOAD FIELD */}
		</>
	);
}
