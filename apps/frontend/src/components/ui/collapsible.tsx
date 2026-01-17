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
	const { className, children, ...otherProps } = props;
	return (
		<BaseUICollapsible.Panel
			className={cn(
				"flex h-[var(--collapsible-panel-height)] flex-col overflow-hidden pt-2 transition-all duration-300 ease-out",
				"data-[ending-style]:h-0 data-[starting-style]:h-0 data-[ending-style]:pt-0 data-[starting-style]:pt-0 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
				className,
			)}
			{...otherProps}
		>
			<div className="flex flex-col gap-1">{children}</div>
		</BaseUICollapsible.Panel>
	);
}

Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;
