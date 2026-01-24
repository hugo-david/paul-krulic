import type { Preview } from "@storybook/nextjs";
import "../src/assets/styles/globals.css";
import { AnimationProvider } from "../src/providers/animation";

const preview: Preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
	},
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<AnimationProvider>
				<Story />
			</AnimationProvider>
		),
	],
};

export default preview;
