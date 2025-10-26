import { parseAsStringEnum, useQueryState } from "nuqs";
import {
	FILTER_VALUES,
	type FILTERS_MAPPING_TYPE,
} from "@/src/features/home/filters";
import { cn } from "@/src/utils/cn";

export function HomeButtonFilter({ label, value }: FILTERS_MAPPING_TYPE) {
	const [type, setType] = useQueryState(
		"type",
		parseAsStringEnum<(typeof FILTER_VALUES)[number]>([
			...FILTER_VALUES,
		]).withDefault(""),
	);
	return (
		<button
			type="button"
			className={cn(
				"cursor-pointer text-secondary-500 uppercase hover:underline",
				type === value && "text-primary-500",
			)}
			onClick={() => {
				setType(value);
			}}
		>
			{label}
		</button>
	);
}
