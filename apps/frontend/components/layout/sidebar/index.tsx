import Image from "next/image";
import Link from "next/link";
import { SidebarDropdown } from "@/components/layout/sidebar/dropdown";

export function SidebarIndex() {
	// TODO: Remplacer par des données de l'API
	const works = ["Projet 1", "Projet 2", "Projet 3"];
	const texts = ["Texte 1", "Texte 2"];
	const exhibitions = ["Expo 1", "Expo 2", "Expo 3"];

	return (
		<nav className="hidden md:grid sticky w-64 min-h-screen py-14">
			<div className="flex flex-col items-center">
				<div className="flex flex-col gap-7">
					<Link href="/">
						<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
					</Link>
					<div className="flex flex-col gap-1.5">
						<SidebarDropdown
							trigger={<p className="uppercase">Travaux</p>}
							contentClassName="flex flex-col"
						>
							{works.map((work) => (
								<Link
									key={work}
									href={`/works`}
									className="text-sm hover:underline"
								>
									{work}
								</Link>
							))}
						</SidebarDropdown>
						<SidebarDropdown
							trigger={<p className="uppercase">Textes</p>}
							contentClassName="flex flex-col gap-1"
						>
							{texts.map((text) => (
								<Link
									key={text}
									href={`/texts/${text}`}
									className="text-sm hover:underline"
								>
									{text}
								</Link>
							))}
						</SidebarDropdown>
						<SidebarDropdown
							trigger={<p className="uppercase">Expositions</p>}
							contentClassName="flex flex-col gap-1"
						>
							{exhibitions.map((exhibition) => (
								<Link
									key={exhibition}
									href={`/exhibitions/${exhibition}`}
									className="text-sm hover:underline"
								>
									{exhibition}
								</Link>
							))}
						</SidebarDropdown>
					</div>
					<div className="flex flex-col gap-1.5">
						<Link href="/about" className="uppercase">
							A propos
						</Link>
						<Link href="/contact" className="uppercase">
							Contact
						</Link>
						<Link href="/instagram" className="uppercase">
							Instagram
						</Link>
					</div>
				</div>
			</div>
		</nav>
	);
}
