type ExhibitionPageProps = {
	params: Promise<{
		exhibitionId: string;
	}>;
};

export default async function ExhibitionPage({ params }: ExhibitionPageProps) {
	const { exhibitionId } = await params;
	return <p>ExhibitionPage {exhibitionId}</p>;
}
