import type { Meta, StoryObj } from "@storybook/nextjs";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const meta = {
	title: "Data Entry/ Input",
	component: Input,
	parameters: {
		layout: "centered",
	},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: "Enter text...",
	},
};

export const Disabled: Story = {
	args: {
		placeholder: "Disabled input",
		disabled: true,
	},
};

export const Invalid: Story = {
	render: (args) => (
		<Field invalid>
			<Input {...args} />
			<Field.Error>Please enter a valid email address.</Field.Error>
		</Field>
	),
	args: {
		placeholder: "Invalid input",
		defaultValue: "invalid@example",
	},
};
