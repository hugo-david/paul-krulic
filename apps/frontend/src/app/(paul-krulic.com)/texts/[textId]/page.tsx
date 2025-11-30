import { TextContent } from "@/src/features/texts/content";
import { TextHeader } from "@/src/features/texts/header";

type Props = {
	params: Promise<{
		textId: string;
	}>;
};

export default async function TextPage({ params }: Props) {
	const { textId } = await params;

	return (
		<div className="space-y-6 py-6 md:space-y-12 md:py-24">
			<TextHeader textId={textId} />
			<TextContent textId={textId} />
		</div>
	);
}
