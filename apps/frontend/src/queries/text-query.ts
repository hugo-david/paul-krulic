import qs from "qs";
import { clientApi } from "@/src/libs/api-client";
import type { TextsTypeResponse, TextTypeResponse } from "@/src/types/text";

export const textQueries = {
	menu: () => {
		const q = qs.stringify(
			{
				fields: ["id", "title", "documentId", "createdAt"],
				sort: ["createdAt:desc"],
				pagination: {
					start: 0,
					limit: 5,
					withCount: true,
				},
			},
			{ encodeValuesOnly: true },
		);

		return {
			queryKey: ["text"],
			queryFn: async () => {
				return clientApi.get(`texts?${q}`).json<TextsTypeResponse>();
			},
		};
	},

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
