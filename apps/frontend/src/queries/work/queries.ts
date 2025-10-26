import { queryOptions } from "@tanstack/react-query";
import { workQs } from "@/src/queries/work/qs";
import type { WorkMenuTypeResponse, WorkTypeResponse } from "@/src/types/work";
import { getApi } from "@/src/utils/api";

export const workQueries = {
	list: () =>
		queryOptions({
			queryKey: ["works"],
			queryFn: async () => {
				const api = await getApi();
				return await api.get(`works?${workQs.list()}`).json<WorkTypeResponse>();
			},
		}),

	menu: () =>
		queryOptions({
			queryKey: ["works", "menu"],
			queryFn: async () => {
				const api = await getApi();
				return await api
					.get(`works?${workQs.menu()}`)
					.json<WorkMenuTypeResponse>();
			},
		}),
};
