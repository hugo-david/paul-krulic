import { queryOptions } from "@tanstack/react-query";
import { getApi } from "@/src/libs/api-client";
import type { ContactResponseType } from "@/src/types/contact";

export const contactQueries = {
	list: () =>
		queryOptions({
			queryKey: ["contact"],
			queryFn: async () => {
				const api = await getApi();
				return await api.get(`contact?populate=*`).json<ContactResponseType>();
			},
		}),
};
