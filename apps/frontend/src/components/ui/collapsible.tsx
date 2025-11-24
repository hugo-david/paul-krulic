import { Collapsible as BaseUICollapsible } from "@base-ui-components/react";
import type { PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

export function Collapsible(
	props: PropsWithChildren<BaseUICollapsible.Root.Props>,
) {
	return (
		<BaseUICollapsible.Root
			className="flex w-full items-center justify-center text-primary-500"
			{...props}
		/>
	);
}

function CollapsibleTrigger(
	props: PropsWithChildren<BaseUICollapsible.Trigger.Props>,
) {
	const { className, ...otherProps } = props;
	return (
		<BaseUICollapsible.Trigger
			className={cn("group cursor-pointer text-primary-500", className)}
			{...otherProps}
		/>
	);
}

function CollapsibleContent(
	props: PropsWithChildren<BaseUICollapsible.Panel.Props>,
) {
	const { className, ...otherProps } = props;
	return (
		<BaseUICollapsible.Panel
			className={cn(
				"mt-2 flex h-[var(--collapsible-panel-height)] flex-col gap-1 overflow-hidden transition-all duration-250 ease-in-out",
				"data-[ending-style]:h-0 data-[starting-style]:h-0",
				"data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
				"data-[ending-style]:translate-y-[-10px] data-[starting-style]:translate-y-[-10px]",
				className,
			)}
			{...otherProps}
		/>
	);
}

Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;
