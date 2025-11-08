import { Slot } from "@radix-ui/react-slot";
import { LoaderCircleIcon } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion } from "motion/react";
import { span as MotionSpan } from "motion/react-m";
import type { ButtonHTMLAttributes, Ref } from "react";
import { useFormContext } from "@/src/hooks/tanstack";
import { cn } from "@/src/utils/cn";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	ref?: Ref<HTMLButtonElement>;
	asChild?: boolean;
	variant?: "primary" | "outline" | "ghost";
	size?: "md" | "icon-md";
	loading?: boolean;
};

export function Button({
	children,
	ref,
	asChild,
	variant = "primary",
	size = "md",
	loading,
	disabled,
	className,
	...props
}: ButtonProps) {
	const buttonClassName = cn(
		"relative inline-flex items-center justify-center overflow-hidden border border-transparent font-medium text-sm outline-none transition-colors disabled:cursor-not-allowed [&_svg]:shrink-0",
		{
			"bg-transparent text-black hover:not-disabled:bg-gray-100 focus-visible:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-500":
				variant === "ghost",
		},
		{
			"h-10 px-4 [&_svg]:size-4": size === "md",
			"size-10 [&_svg]:size-4": size === "icon-md",
		},
		{
			"disabled:cursor-progress": loading,
		},
		{
			"inline-flex items-center justify-center gap-2 whitespace-nowrap":
				asChild,
		},
		className,
	);

	if (asChild) {
		return (
			<Slot className={buttonClassName} {...props}>
				{children}
			</Slot>
		);
	}

	return (
		<LazyMotion features={domAnimation}>
			<button
				className={buttonClassName}
				ref={ref}
				disabled={disabled || loading}
				{...props}
			>
				<MotionSpan
					className="inline-flex items-center justify-center gap-2 whitespace-nowrap"
					initial={false}
					animate={{
						opacity: loading ? 0 : 1,
						y: loading ? "-100%" : 0,
					}}
				>
					{children}
				</MotionSpan>
				<AnimatePresence initial={false}>
					{loading && (
						<MotionSpan
							initial={{ y: "100%", opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							className="absolute"
						>
							<LoaderCircleIcon className="size-5! animate-spin" />
						</MotionSpan>
					)}
				</AnimatePresence>
			</button>
		</LazyMotion>
	);
}
