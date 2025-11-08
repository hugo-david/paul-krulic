import { Input as BaseUiInput } from "@base-ui-components/react";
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
					"h-10 w-full rounded-md border border-neutral-400 bg-white px-3 text-base text-neutral-700 outline-none transition-colors placeholder:text-neutral-500 sm:text-sm",
					// hover
					"hover:not-disabled:border-neutral-500",
					// focus
					"focus-visible:border-neutral-500",
					// disabled
					"disabled:cursor-not-allowed disabled:bg-neutral-100",
					// // invalid
					// "data-[invalid]:border-red-500",
					// // invalid + hover
					// "data-[invalid]:hover:border-red-500",
					// // invalid + focus
					// "data-[invalid]:focus-visible:border-red-500",
				)}
				{...rest}
			/>
		</div>
	);
}
