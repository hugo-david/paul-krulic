import type { TextTypeResponse } from "@/src/types/text";
import { getApi } from "@/utils/api";

export const textQueries = {
	list: () => {
		return {
			queryKey: ["text"],
			queryFn: async () => {
				const client = await getApi();
				return client.get("texts").json<TextTypeResponse>();
			},
		};
	},
};
