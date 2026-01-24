"use client";

import { HomeButtonFilter } from "./filter-button";

export const FILTER_VALUES = [
	"",
	"sculptures",
	"installation",
	"paintings",
] as const;

export type FILTERS_MAPPING_TYPE = {
	label: string;
	value: (typeof FILTER_VALUES)[number];
};

const FILTERS_MAPPING: FILTERS_MAPPING_TYPE[] = [
	{
		label: "tous",
		value: "",
	},
	{
		label: "sculptures",
		value: "sculptures",
	},
	{
		label: "Installations",
		value: "installation",
	},
	{
		label: "Peintures/dessins",
		value: "paintings",
	},
];

export function HomeFilters() {
	return (
		<div className="flex flex-wrap gap-3 md:gap-8">
			{FILTERS_MAPPING.map(({ label, value }) => (
				<HomeButtonFilter key={value} label={label} value={value} />
			))}
		</div>
	);
}
