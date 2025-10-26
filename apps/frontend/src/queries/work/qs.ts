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
	menu: () => {
		return qs.stringify(
			{
				fields: ["id", "title", "documentId"],
			},
			{ encodeValuesOnly: true },
		);
	},
};
