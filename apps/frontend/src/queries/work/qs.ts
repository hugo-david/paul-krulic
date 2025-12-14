import qs from "qs";

export const workQs = {
	list: () => {
		return qs.stringify(
			{
				populate: "*",
			},
			{ encodeValuesOnly: true },
		);
	},

	"by-work-type": (workType: string) => {
		return qs.stringify(
			{
				filters: {
					...(workType
						? {
								type: workType,
							}
						: null),
				},
				fields: ["id", "title", "documentId", "date"],
				populate: ["cover_image"],
			},
			{
				encodeValuesOnly: true,
			},
		);
	},

	menu: () => {
		return qs.stringify(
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
	},

	show: () => {
		return qs.stringify(
			{
				populate: {
					cover_image: {
						fields: ["url", "alternativeText", "width", "height"],
					},
					section: {
						populate: "*",
					},
					gallery: {
						fields: ["url", "alternativeText", "width", "height"],
					},
				},
			},
			{ encodeValuesOnly: true },
		);
	},
};
