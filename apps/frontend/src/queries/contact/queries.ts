import { queryOptions } from "@tanstack/react-query";
import { clientApi } from "@/src/libs/api-client";
import type { ContactResponseType } from "@/src/types/contact";

export const contactQueries = {
	list: () =>
		queryOptions({
			queryKey: ["contact"],
			queryFn: async () => {
				return await clientApi
					.get(`contact?populate=*`)
					.json<ContactResponseType>();
			},
		}),
};
