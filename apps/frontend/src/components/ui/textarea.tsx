import type { ComponentProps, Ref } from "react";
import { useFieldContext } from "@/libs/tanstack-form/index";
import { cn } from "@/utils/cn";

export type TextareaProps = ComponentProps<"textarea"> & {
	ref?: Ref<HTMLTextAreaElement>;
};

export function Textarea({ className, ref, ...props }: TextareaProps) {
	return (
		<div
			className={cn(
				"relative flex items-center has-disabled:opacity-50",
				className,
			)}
		>
			<textarea
				className={cn(
					// default
					"min-h-52 w-full resize-y border border-primary-500 bg-white p-3 text-base text-primary-500 outline-none transition-colors placeholder:text-secondary-500 sm:text-sm",
					// hover
					"hover:not-disabled:border-secondary-500",
					// focus
					"focus-visible:border-primary-500",
					// disabled
					"disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-100",
					// invalid
					"aria-invalid:border-red-500 aria-invalid:text-red-500 aria-invalid:hover:not-disabled:border-red-500",
				)}
				ref={ref}
				{...props}
			/>
		</div>
	);
}

export type TanstackTextareaProps = Omit<
	TextareaProps,
	"value" | "onChange" | "onBlur"
>;

function TanstackTextarea(props: TanstackTextareaProps) {
	const field = useFieldContext<string>();

	return (
		<Textarea
			value={field.state.value ?? ""}
			onChange={(e) => field.handleChange(e.target.value)}
			onBlur={field.handleBlur}
			{...props}
		/>
	);
}

Textarea.Tanstack = TanstackTextarea;
