import { queryOptions } from "@tanstack/react-query";
import { clientApi } from "@/src/libs/api-client";
import { workQs } from "@/src/queries/work/qs";
import type {
	WorkHomeFilteredByType,
	WorkMenuTypeResponse,
	WorkTypeResponse,
} from "@/src/types/work";

export const workQueries = {
	list: () =>
		queryOptions({
			queryKey: ["works", workQs.list()],
			queryFn: async () => {
				return await clientApi
					.get(`works?${workQs.list()}`)

					.json<WorkTypeResponse>();
			},
		}),

	"by-work-type": (workType: string) =>
		queryOptions({
			queryKey: ["works", workType],
			queryFn: async () => {
				return await clientApi
					.get(`works?${workQs["by-work-type"](workType)}`)
					.json<WorkHomeFilteredByType>();
			},
		}),

	menu: () =>
		queryOptions({
			queryKey: ["works", "menu"],
			queryFn: async () => {
				return await clientApi
					.get(`works?${workQs.menu()}`)
					.json<WorkMenuTypeResponse>();
			},
		}),
};
