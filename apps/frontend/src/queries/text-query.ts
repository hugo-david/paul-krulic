import { getApi } from "@/src/libs/api-client";
import type { TextsTypeResponse, TextTypeResponse } from "@/src/types/text";

export const textQueries = {
	list: () => {
		return {
			queryKey: ["text"],
			queryFn: async () => {
				const client = await getApi();
				return client.get("texts").json<TextsTypeResponse>();
			},
		};
	},

	getOne: ({ id }: TextQueriesGetOneParams) => {
		return {
			queryKey: ["text", id],
			queryFn: async () => {
				const client = await getApi();
				return client.get(`texts/${id}`).json<TextTypeResponse>();
			},
		};
	},
};

type TextQueriesGetOneParams = {
	id: string;
};
