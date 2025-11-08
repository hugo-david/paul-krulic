"use client";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type ButtonTanstackProps = Omit<ButtonProps, "disabled"> & {
	label: string;
};

function SubscribeButton({ label, ...props }: ButtonTanstackProps) {
	const form = useFormContext();

	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button
					disabled={isSubmitting}
					{...props}
					className="w-fit cursor-pointer border border-primary-500"
				>
					{label}
				</Button>
			)}
		</form.Subscribe>
	);
}

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts();

const { useAppForm, withFieldGroup, withForm } = createFormHook({
	fieldComponents: {
		Input: Input.Tanstack,
		Textarea: Textarea.Tanstack,
	},
	formComponents: {
		SubscribeButton,
	},
	fieldContext,
	formContext,
});

export { useAppForm, withFieldGroup, withForm };
