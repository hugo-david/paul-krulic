import { clientApi } from "@/src/libs/api-client";
import type { AboutType } from "@/src/types/about";
import { aboutQueries } from "./about-query";

export const aboutApi = {
	list: async () => {
		return clientApi
			.get("about", {
				searchParams: aboutQueries["list-qs"](),
			})
			.json<AboutType>();
	},
};
