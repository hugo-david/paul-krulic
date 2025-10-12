import { queryOptions } from "@tanstack/react-query";
import qs from "qs";
import { useApi } from "@/utils/api";

export const aboutQueries = {
	list: () =>
		queryOptions({
			queryKey: ["about"],
			queryFn: async () => {
				const api = await useApi();
				const query = qs.stringify(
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

				return await api.get(`about?${query}`).json();
			},
		}),
};
