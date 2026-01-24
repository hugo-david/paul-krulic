import { Input as BaseUiInput } from "@base-ui-components/react";
import { useFieldContext } from "@/libs/tanstack-form/index";
import { cn } from "@/utils/cn";

export type InputProps = BaseUiInput.Props;

export function Input(props: InputProps) {
	const { className, ...rest } = props;

	return (
		<div
			className={cn(
				"relative flex items-center has-disabled:opacity-50",
				className,
			)}
		>
			<BaseUiInput
				onWheel={(e) => e.currentTarget.blur()}
				className={cn(
					// default
					"h-10 w-full border border-primary-500 bg-white px-3 text-base text-primary-500 outline-none transition-colors placeholder:text-secondary-500 sm:text-sm",
					// hover
					"hover:not-disabled:border-secondary-500",
					// focus
					"focus-visible:border-primary-500",
					// disabled
					"disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-100",
					// invalid
					"data-invalid:border-red-500 data-invalid:text-red-500 data-invalid:hover:not-disabled:border-red-500",
				)}
				{...rest}
			/>
		</div>
	);
}

export type TanstackInputProps = Omit<
	InputProps,
	"value" | "onChange" | "onBlur"
>;

function TanstackInput(props: TanstackInputProps) {
	const field = useFieldContext<string>();

	return (
		<Input
			value={field.state.value ?? ""}
			onChange={(e) => field.handleChange(e.target.value)}
			onBlur={field.handleBlur}
			{...props}
		/>
	);
}

Input.Tanstack = TanstackInput;
