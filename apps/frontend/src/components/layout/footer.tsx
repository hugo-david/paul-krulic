import Link from "next/link";
import { Tooltip } from "@/components/ui/tooltip";

export function Footer() {
	return (
		<footer className="flex w-full flex-wrap justify-around gap-2 border-t border-t-primary-500 bg-white py-4 text-primary-500">
			<Link
				href={
					"https://www.instagram.com/paulkrulic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
				}
				target="_blank"
				rel="noopener noreferrer"
				className="text-sm"
			>
				Instagram
			</Link>

			<Tooltip>
				<Tooltip.Trigger>
					<p className="text-sm">E-mail</p>
				</Tooltip.Trigger>
				<Tooltip.Content>test@example.com</Tooltip.Content>
			</Tooltip>

			<Tooltip>
				<Tooltip.Trigger>
					<p className="text-sm">Téléphone</p>
				</Tooltip.Trigger>
				<Tooltip.Content>06 38 93 26 66</Tooltip.Content>
			</Tooltip>

			<p className="text-sm">Webdesign : Pauline Noël</p>

			<p className="text-sm">Développement : Hugo DAVID</p>
		</footer>
	);
}
