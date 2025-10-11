import type { Meta, StoryObj } from "@storybook/nextjs";
import { ArrowRight } from "lucide-react";
import { Collapsible } from "@/components/ui/collapsible";

const meta = {
	title: "Menu/Collapsible",
	component: Collapsible,
	parameters: {
		layout: "centered",
	},
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Collapsible className="w-48">
			<Collapsible.Trigger className={"group flex items-center"}>
				<ArrowRight className="mr-2 h-4 w-4 transition-all ease-out group-data-[panel-open]:rotate-90" />
				Open
			</Collapsible.Trigger>
			<Collapsible.Content>
				<a
					href="/"
					className="text-secondary-500 hover:text-black transition-colors text-base"
				>
					Projet 1 - titre lorem ipsum
				</a>
				<a
					href="/"
					className="text-secondary-500 hover:text-black transition-colors text-base"
				>
					Projet 2 - titre lorem ipsum
				</a>
			</Collapsible.Content>
		</Collapsible>
	),
};
