import Link from "next/link";
import { Tooltip } from "@/components/ui/tooltip";

export function Footer() {
	return (
		<footer className="relative z-10 flex w-full flex-wrap justify-around gap-2 border-t border-t-primary-500 py-4 text-primary-500">
			<Tooltip>
				<Tooltip.Trigger>
					<p className="text-sm">Téléphone</p>
				</Tooltip.Trigger>
				<Tooltip.Content>06 43 52 48 74</Tooltip.Content>
			</Tooltip>

			<Tooltip>
				<Tooltip.Trigger>
					<p className="text-sm">E-mail</p>
				</Tooltip.Trigger>
				<Tooltip.Content>paul.krulic2a@gmail.com</Tooltip.Content>
			</Tooltip>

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

			<p className="text-sm">Webdesign : Pauline Noël</p>

			<p className="text-sm">Développement : Hugo DAVID</p>
		</footer>
	);
}
