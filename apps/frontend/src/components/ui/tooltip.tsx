import { Tooltip as BaseUITooltip } from "@base-ui-components/react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

export type TooltipProps = BaseUITooltip.Root.Props;

export function Tooltip(props: TooltipProps) {
	return <BaseUITooltip.Root {...props} />;
}

export type TooltipTriggerProps = BaseUITooltip.Trigger.Props;

function TooltipTrigger(props: TooltipTriggerProps) {
	return <BaseUITooltip.Trigger {...props} />;
}

export type TooltipContentProps = BaseUITooltip.Positioner.Props;

function TooltipContent(props: TooltipContentProps) {
	const { children, className, sideOffset = 10, ...rest } = props;

	return (
		<BaseUITooltip.Portal>
			<BaseUITooltip.Positioner
				sideOffset={sideOffset}
				className="z-50"
				{...rest}
			>
				<BaseUITooltip.Popup
					className={cn(
						"z-50 flex max-w-96 origin-(--transform-origin) flex-col bg-[canvas] p-2 text-sm shadow shadow-gray-300 outline-1 outline-gray-300 transition-[transform,scale,opacity] data-ending-style:scale-90 data-starting-style:scale-90 data-ending-style:opacity-0 data-starting-style:opacity-0 data-instant:duration-0",
						className,
					)}
				>
					<BaseUITooltip.Arrow className="data-[side=right]:-rotate-90 data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=top]:bottom-[-8px] data-[side=right]:left-[-13px] data-[side=left]:rotate-90 data-[side=top]:rotate-180">
						<ArrowSvg />
					</BaseUITooltip.Arrow>
					{children}
				</BaseUITooltip.Popup>
			</BaseUITooltip.Positioner>
		</BaseUITooltip.Portal>
	);
}

Tooltip.Trigger = TooltipTrigger;
Tooltip.Content = TooltipContent;

function ArrowSvg(props: ComponentProps<"svg">) {
	return (
		<svg
			width="20"
			height="10"
			viewBox="0 0 20 10"
			fill="none"
			role="presentation"
			{...props}
		>
			<path
				d="M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z"
				className="fill-[canvas]"
			/>
			<path
				d="M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z"
				className="fill-gray-200 dark:fill-none"
			/>
			<path
				d="M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z"
				className="dark:fill-gray-300"
			/>
		</svg>
	);
}
