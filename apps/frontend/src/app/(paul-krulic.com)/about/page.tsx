import { AboutCoverImage } from "@/src/features/about/components/cover-image";
import { AboutPageSections } from "@/src/features/about/components/sections";

export default async function AboutPage() {
	return (
		<div className="w-full space-y-20">
			<AboutCoverImage />
			<AboutPageSections />
		</div>
	);
}
