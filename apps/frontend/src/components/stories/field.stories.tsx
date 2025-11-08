import type { Meta, StoryObj } from "@storybook/nextjs";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Field> = {
	title: "Data Display / Field",
	component: Field,
	argTypes: {
		invalid: {
			type: "boolean",
			control: {
				type: "boolean",
			},
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (props) => {
		return (
			<Field id="bidule" className="grid gap-1" {...props}>
				<Field.Label>Label</Field.Label>
				<Input />
				<Field.Description>Description</Field.Description>
				<Field.Error>Error</Field.Error>
			</Field>
		);
	},
};
