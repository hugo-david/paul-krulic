import { parseAsStringEnum, useQueryState } from "nuqs";
import {
	FILTER_VALUES,
	type FILTERS_MAPPING_TYPE,
} from "@/src/features/home/filters";
import { cn } from "@/src/utils/cn";

export function HomeButtonFilter({ label, value }: FILTERS_MAPPING_TYPE) {
	const [workType, setWorkType] = useQueryState(
		"workType",
		parseAsStringEnum<(typeof FILTER_VALUES)[number]>([
			...FILTER_VALUES,
		]).withDefault(""),
	);
	return (
		<button
			type="button"
			className={cn(
				"mt-6 cursor-pointer text-secondary-500 text-sm uppercase hover:underline md:text-base",
				workType === value && "text-primary-500",
			)}
			onClick={() => {
				setWorkType(value, { scroll: false });
			}}
		>
			{label}
		</button>
	);
}
