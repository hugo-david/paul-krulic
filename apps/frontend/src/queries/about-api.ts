import type { AboutType } from "@/src/types/about";
import { getApi } from "@/utils/api";
import { aboutQueries } from "./about-query";

export const aboutApi = {
	list: async () => {
		const client = await getApi();
		return client
			.get("about", {
				searchParams: aboutQueries["list-qs"](),
			})
			.json<AboutType>();
	},
};
