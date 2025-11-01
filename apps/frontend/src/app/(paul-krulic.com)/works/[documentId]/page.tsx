type WorkPageProps = {
	params: Promise<{ documentId: string }>;
};

export default async function WorkPage({ params }: WorkPageProps) {
	const { documentId } = await params;

	return (
		<div className="space-y-6 py-6 md:space-y-12 md:py-24">
			Hello {documentId}
		</div>
	);
}
