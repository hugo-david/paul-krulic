import { Field } from "@/src/components/ui/field";
import { Textarea, type TextareaProps } from "@/src/components/ui/textarea";
import { useFieldContext } from "..";

export type TanstackTextareaProps = Omit<
	TextareaProps,
	"value" | "onChange" | "onBlur"
> & {
	label?: string;
};

export function TextAreaField(props: TanstackTextareaProps) {
	const { label } = props;
	const field = useFieldContext<string>();

	return (
		<Field invalid={!field.state.meta.isValid}>
			{label && <Field.Label>{label}</Field.Label>}

			<Textarea
				value={field.state.value ?? ""}
				onChange={(e) => field.handleChange(e.target.value)}
				onBlur={field.handleBlur}
				{...props}
			/>

			{field.state.meta.errors.map((error) => {
				return (
					<Field.Error key={`${error.code}-${error.path}`}>
						{error.message}
					</Field.Error>
				);
			})}
		</Field>
	);
}
