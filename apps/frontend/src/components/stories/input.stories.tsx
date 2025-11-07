import type {  Meta,  StoryObj } from "@storybook/nextjs";
import { Input } from "../ui/input";

const meta = {
title: "Data Entry/ Input",
	component: Input,
	parameters: {
		layout: "centered",
	},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;
