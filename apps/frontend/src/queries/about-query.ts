import { queryOptions } from "@tanstack/react-query";
import qs from "qs";
import type { AboutType } from "@/src/types/about";
import { getApi } from "@/utils/api";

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
