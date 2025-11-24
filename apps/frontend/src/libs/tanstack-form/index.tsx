"use client";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { SubmitButton } from "@/libs/tanstack-form/components/submit-button";
import { Textfield } from "@/libs/tanstack-form/components/text-field";
import { TextAreaField } from "@/libs/tanstack-form/components/textarea-field";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts();

const { useAppForm, withFieldGroup, withForm } = createFormHook({
	fieldComponents: {
		Textfield,
		TextAreaField,
	},
	formComponents: {
		SubmitButton,
	},
	fieldContext,
	formContext,
});

export { useAppForm, withFieldGroup, withForm };
