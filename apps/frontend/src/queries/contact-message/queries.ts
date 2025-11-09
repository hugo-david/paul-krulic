import { queryOptions } from "@tanstack/react-query";
import type { ContactResponseType } from "@/src/types/contact";
import { getApi } from "@/src/utils/api";

export const contactMessagesQueries = {
	list: () =>
		queryOptions({
			queryKey: ["contact"],
			queryFn: async () => {
				const api = await getApi();
				// @TODO POST contact-message
				// return await api.post(`contact?populate=*`).json<ContactResponseType>();
			},
		}),
};
