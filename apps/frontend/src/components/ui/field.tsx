import { Field as BaseUiField } from "@base-ui-components/react";
import type { AnyFieldApi } from "@tanstack/react-form";
import { useFormContext } from "@/src/hooks/tanstack";
import { cn } from "@/utils/cn";

export type FieldProps = BaseUiField.Root.Props;

export function Field(props: FieldProps) {
	return <BaseUiField.Root {...props} />;
}

export type LabelProps = BaseUiField.Label.Props & {
	required?: boolean;
};

function Label(props: LabelProps) {
	const { className, required, ...rest } = props;

	return (
		<BaseUiField.Label
			className={cn(
				// default
				"font-semibold text-primary-500 text-sm transition-colors",
				// invalid
				"data-invalid:text-red-500",
				{
					"after:pl-0.5 after:text-red-500 after:content-['*']": required,
				},
				className,
			)}
			{...rest}
		/>
	);
}

export type DescriptionProps = BaseUiField.Description.Props;

function Description(props: DescriptionProps) {
	const { className, ...rest } = props;

	return (
		<BaseUiField.Description
			className={cn("text-gray-500 text-xs", className)}
			{...rest}
		/>
	);
}

export type ErrorProps = BaseUiField.Error.Props & { field: AnyFieldApi };

// biome-ignore lint/suspicious/noShadowRestrictedNames: This is a valid name
function Error({ field, ...props }: ErrorProps) {
	const { className, ...rest } = props;

	return (
		<>
			{field.state.meta.isTouched && !field.state.meta.isValid ? (
				<BaseUiField.Error
					match={true}
					className={cn("text-red-500 text-xs", className)}
					{...rest}
				>
					{field.state.meta.errors.map((e) => e.message).join(", ")}
				</BaseUiField.Error>
			) : null}
		</>
	);
}

Field.Label = Label;
Field.Description = Description;
Field.Error = Error;
