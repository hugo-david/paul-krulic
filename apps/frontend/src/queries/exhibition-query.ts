import { queryOptions } from "@tanstack/react-query";
import qs from "qs";
import { clientApi } from "@/src/libs/api-client";

import type {
	ExhibitionIndexType,
	ExhibitionMenuTypeResponse,
	ExhibitionShowTypeResponse,
} from "@/types/exhibitions";

/**
 * @description
 * menu: sidebar exhibitions items
 * show: exhibition item
 * show: index of cards exhibitions
 *
 */
export const exhibitionQueries = {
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

		return queryOptions({
			queryKey: ["exhibitions", q],
			queryFn: async () => {
				return await clientApi
					.get(`exhibitions?${q}`)
					.json<ExhibitionMenuTypeResponse>();
			},
		});
	},

	show: ({ documentId }: { documentId: string }) => {
		const q = qs.stringify(
			{
				populate: "*",
			},
			{ encodeValuesOnly: true },
		);

		return queryOptions({
			queryKey: ["exhibitions", documentId, q],
			queryFn: async () => {
				return await clientApi
					.get(`exhibitions/${documentId}?${q}`)
					.json<ExhibitionShowTypeResponse>();
			},
		});
	},

	index: () => {
		const q = qs.stringify(
			{
				fields: ["id", "documentId", "title", "description"],
				populate: {
					main_picture: {
						fields: ["url", "alternativeText", "width", "height"],
					},
				},
			},
			{ encodeValuesOnly: true },
		);

		return queryOptions({
			queryKey: ["exhibitions", q],
			queryFn: async () => {
				return await clientApi
					.get(`exhibitions?${q}`)

					.json<ExhibitionIndexType>();
			},
		});
	},
};
