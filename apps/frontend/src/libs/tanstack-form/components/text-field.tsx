import { Field } from "@/src/components/ui/field";
import { Input, type InputProps } from "@/src/components/ui/input";
import { useFieldContext } from "..";

export type TextfieldInputProps = Omit<
	InputProps,
	"value" | "onChange" | "onBlur"
> & {
	label?: string;
};

export function Textfield(props: TextfieldInputProps) {
	const { label } = props;
	const field = useFieldContext<string>();

	return (
		<Field invalid={!field.state.meta.isValid}>
			{label && <Field.Label>{label}</Field.Label>}

			<Input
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
