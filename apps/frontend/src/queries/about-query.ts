import { queryOptions } from "@tanstack/react-query";
import qs from "qs";
import { clientApi } from "@/src/libs/api-client";
import type { AboutType } from "@/src/types/about";

export const aboutQueries = {
	"list-qs": () => {
		return qs.stringify(
			{
				populate: {
					cover_image: {
						fields: ["url"],
					},
					section: {
						populate: "*",
					},
					cv: { fields: ["url", "name", "mime"] },
					portfolio: { fields: ["url", "name", "mime"] },
				},
			},
			{ encodeValuesOnly: true },
		);
	},
	list: () =>
		queryOptions({
			queryKey: ["about"],
			queryFn: async () => {
				return await clientApi
					.get(`about?${aboutQueries["list-qs"]()}`)
					.json<AboutType>();
			},
		}),
};
