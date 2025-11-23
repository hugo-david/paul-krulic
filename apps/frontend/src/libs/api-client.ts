import ky from "ky";

export const clientApi = ky.create({
	prefixUrl: `${process.env.NEXT_PUBLIC_BASE_API_URL}/api`,
	headers: {
		"Content-Type": "application/json",
		Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}` || "",
	},
});
