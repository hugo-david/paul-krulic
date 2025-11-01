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
				fields: ["id", "title", "documentId"],
			},
			{ encodeValuesOnly: true },
		);
	},
};
