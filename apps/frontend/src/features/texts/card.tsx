import Link from "next/link";
import type { TextType } from "@/src/types/text";

type TextCardProps = {
	text: TextType;
};

export function TextCard({ text }: TextCardProps) {
	return (
		<div className="flex w-full flex-col gap-2 md:w-80">
			<div className="w-4 border border-primary-500 border-t-px" />
			<Link href={`/texts/${text.documentId}`} className="group">
				<h2 className="font-semibold text-primary-500 group-hover:underline group-hover:underline-offset-3">
					{text.title}
				</h2>
				<p className="text-primary-500">{text.description}</p>
			</Link>
		</div>
	);
}
