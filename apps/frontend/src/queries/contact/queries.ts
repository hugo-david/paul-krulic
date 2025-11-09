import { queryOptions } from "@tanstack/react-query";
import type { ContactResponseType } from "@/src/types/contact";
import { getApi } from "@/src/utils/api";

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
