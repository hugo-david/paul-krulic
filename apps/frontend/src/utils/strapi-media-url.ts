export function getStrapiMediaUrl(url: string | null | undefined): string {
	if (!url) return "";

	// Si l'URL est déjà absolue (commence par http), la retourner telle quelle
	if (url.startsWith("http")) {
		return url;
	}

	// Sinon, c'est une URL relative, ajouter le base URL de Strapi
	return `${process.env.NEXT_PUBLIC_BASE_API_URL}${url}`;
}
