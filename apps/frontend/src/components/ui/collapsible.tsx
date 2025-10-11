import { Collapsible as BaseUICollapsible } from "@base-ui-components/react";
import { AnimatePresence, domAnimation, LazyMotion, m } from "motion/react";
import {
	createContext,
	type PropsWithChildren,
	useContext,
	useState,
} from "react";

const CollapsibleContext = createContext<{
	isOpen: boolean;
}>({ isOpen: false });

export function Collapsible({
	children,
	onOpenChange,
	...props
}: PropsWithChildren<BaseUICollapsible.Root.Props>) {
	const [isOpen, setIsOpen] = useState(
		props.defaultOpen ?? props.open ?? false,
	);

	const handleOpenChange = (
		open: boolean,
		event: BaseUICollapsible.Root.ChangeEventDetails,
	) => {
		setIsOpen(open);
		onOpenChange?.(open, event);
	};

	return (
		<CollapsibleContext.Provider value={{ isOpen }}>
			<BaseUICollapsible.Root
				className={"flex items-center w-full justify-center text-primary-500"}
				onOpenChange={handleOpenChange}
				{...props}
			>
				{children}
			</BaseUICollapsible.Root>
		</CollapsibleContext.Provider>
	);
}

function CollapsibleTrigger({
	children,
	...props
}: PropsWithChildren<BaseUICollapsible.Trigger.Props>) {
	return (
		<BaseUICollapsible.Trigger
			className="cursor-pointer text-primary-500"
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
	const { isOpen } = useContext(CollapsibleContext);

	return (
		<LazyMotion features={domAnimation}>
			<AnimatePresence initial={false}>
				{isOpen && (
					<BaseUICollapsible.Panel
						keepMounted={true}
						className={"mt-2 overflow-hidden"}
						{...props}
						render={
							<m.div
								initial={{ opacity: 0, height: 0, y: -10 }}
								animate={{ opacity: 1, height: "auto", y: 0 }}
								exit={{ opacity: 0, height: 0, y: -10 }}
								transition={{
									duration: 0.25,
									ease: "easeInOut",
									height: { duration: 0.2 },
								}}
								className="flex flex-col gap-1"
							/>
						}
					>
						{children}
					</BaseUICollapsible.Panel>
				)}
			</AnimatePresence>
		</LazyMotion>
	);
}

Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;
