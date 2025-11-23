import { clientApi } from "@/src/libs/api-client";
import type { TextsTypeResponse, TextTypeResponse } from "@/src/types/text";

export const textQueries = {
	list: () => {
		return {
			queryKey: ["text"],
			queryFn: async () => {
				return clientApi.get("texts").json<TextsTypeResponse>();
			},
		};
	},

	getOne: ({ id }: TextQueriesGetOneParams) => {
		return {
			queryKey: ["text", id],
			queryFn: async () => {
				return clientApi.get(`texts/${id}`).json<TextTypeResponse>();
			},
		};
	},
};

type TextQueriesGetOneParams = {
	id: string;
};
