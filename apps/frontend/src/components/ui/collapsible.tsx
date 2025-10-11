import { Collapsible as BaseUICollapsible } from "@base-ui-components/react";
import type { PropsWithChildren } from "react";

export function Collapsible({
	children,
	...props
}: PropsWithChildren<BaseUICollapsible.Root.Props>) {
	return (
		<BaseUICollapsible.Root
			className={"flex items-center justify-center text-primary-500"}
			{...props}
		>
			{children}
		</BaseUICollapsible.Root>
	);
}

function CollapsibleTrigger({
	children,
	...props
}: PropsWithChildren<BaseUICollapsible.Trigger.Props>) {
	return (
		<BaseUICollapsible.Trigger
			className="cursor-pointer text-primary-500 flex items-center"
			{...props}
		>
			{children}
		</BaseUICollapsible.Trigger>
	);
}

function CollapsibleContent({
	children,
	...props
}: PropsWithChildren<BaseUICollapsible.Panel.Props>) {
	return (
		<BaseUICollapsible.Panel className={"mt-2 flex flex-col gap-1"} {...props}>
			{children}
		</BaseUICollapsible.Panel>
	);
}

Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;
