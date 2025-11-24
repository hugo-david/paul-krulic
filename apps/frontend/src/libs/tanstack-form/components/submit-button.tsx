import { Button, type ButtonProps } from "@/src/components/ui/button";
import { useFormContext } from "..";

export type ButtonTanstackProps = Omit<ButtonProps, "disabled"> & {
	label: string;
};

export function SubmitButton({ label, ...props }: ButtonTanstackProps) {
	const form = useFormContext();

	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button
					disabled={isSubmitting}
					className="w-fit cursor-pointer border border-primary-500"
					{...props}
				>
					{label}
				</Button>
			)}
		</form.Subscribe>
	);
}
