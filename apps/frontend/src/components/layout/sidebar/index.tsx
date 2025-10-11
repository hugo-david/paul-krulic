"use client";

import Image from "next/image";
import Link from "next/link";
import { Collapsible } from "@/components/ui/collapsible";

export function SidebarIndex() {
	// TODO: Remplacer par des données de l'API
	const works = ["Projet 1", "Projet 2", "Projet 3", "Projet 4", "Projet 5"];

	return (
		<nav className="hidden md:grid sticky w-64 min-h-screen py-14">
			<div className="flex flex-col items-center">
				<div className="flex flex-col gap-7">
					<Link href="/">
						<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
					</Link>
					<div className="flex flex-col gap-1.5">
						<Collapsible className="w-full">
							<Collapsible.Trigger className="text-base font-medium cursor-pointer">
								Works
							</Collapsible.Trigger>
							<Collapsible.Content>
								{works.map((work) => (
									<Link
										key={work}
										href={`/works/${work.toLowerCase().replace(" ", "-")}`}
										className="text-xs hover:underline text-secondary-500"
									>
										{work}
									</Link>
								))}
								{works.length >= 5 && (
									<Link
										href="/works"
										className="text-xs underline text-secondary-500 mt-1"
									>
										Voir plus
									</Link>
								)}
							</Collapsible.Content>
						</Collapsible>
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
