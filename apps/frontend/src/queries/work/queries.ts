import { queryOptions } from "@tanstack/react-query";
import { clientApi } from "@/libs/api-client";
import { workQs } from "@/queries/work/qs";
import type {
	WorkHomeFilteredByType,
	WorkMenuTypeResponse,
	WorksTypeResponse,
	WorkTypeResponse,
} from "@/src/types/work";

export const workQueries = {
	list: () =>
		queryOptions({
			queryKey: ["works", workQs.list()],
			queryFn: async () => {
				return await clientApi
					.get(`works?${workQs.list()}`)
					.json<WorksTypeResponse>();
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

	show: ({ workId }: { workId: string }) =>
		queryOptions({
			queryKey: ["works", workId],
			queryFn: async () => {
				return await clientApi
					.get(`works/${workId}?${workQs.show()}`)
					.json<WorkTypeResponse>();
			},
		}),
};
