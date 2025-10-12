import ky from "ky";

export async function useApi() {
	return ky.create({
		prefixUrl: process.env.NEXT_PUBLIC_API_URL,
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}` || "",
		},
	});
}
