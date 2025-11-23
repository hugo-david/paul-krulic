import { queryOptions } from "@tanstack/react-query";
import qs from "qs";
import { getApi } from "@/src/libs/api-client";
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
				},
			},
			{ encodeValuesOnly: true },
		);
	},
	list: () =>
		queryOptions({
			queryKey: ["about"],
			queryFn: async () => {
				const api = await getApi();

				return await api
					.get(`about?${aboutQueries["list-qs"]()}`)
					.json<AboutType>();
			},
		}),
};
