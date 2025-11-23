import ky from "ky";

export const apiServer = ky.create({
	prefixUrl: `${process.env.STRAPI_API_URL}/api`,
	headers: {
		"Content-Type": "application/json",
		Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
	},
});
