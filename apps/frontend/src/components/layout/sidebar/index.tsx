"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { Collapsible } from "@/components/ui/collapsible";
import { textQueries } from "@/src/queries/text-query";

export function SidebarIndex() {
	// TODO: Remplacer par des données de l'API
	const works = ["Projet 1", "Projet 2", "Projet 3", "Projet 4", "Projet 5"];
	// const { data: texts } = useQuery(textQueries.list());

	return (
		<nav className="sticky hidden min-h-screen w-64 py-14 md:grid">
			<div className="flex flex-col items-center">
				<div className="flex flex-col gap-7">
					<Link href="/">
						<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
					</Link>
					<div className="flex flex-col gap-1.5">
						<Collapsible className="w-full">
							<Collapsible.Trigger className="cursor-pointer font-medium">
								Works
							</Collapsible.Trigger>
							<Collapsible.Content>
								{works.map((work) => (
									<Link
										key={work}
										href={`/works/${work.toLowerCase().replace(" ", "-")}`}
										className="text-secondary-500 text-xs hover:underline"
									>
										{work}
									</Link>
								))}
								{works.length >= 5 && (
									<Link
										href="/works"
										className="mt-1 text-secondary-500 text-xs underline"
									>
										Voir plus
									</Link>
								)}
							</Collapsible.Content>
						</Collapsible>
					</div>

					<div className="flex flex-col gap-1.5">
						<Collapsible className="w-full">
							<Collapsible.Trigger className="cursor-pointer font-medium">
								Texts
							</Collapsible.Trigger>
							<Collapsible.Content>
								{texts?.map((text) => (
									<Link
										key={text.id}
										href={`/texts/${text.id}`}
										className="text-secondary-500 text-xs hover:underline"
									>
										{text.title}
									</Link>
								))}
								{/*{texts?.length >= 5 && (
									<Link
										href="/texts"
										className="mt-1 text-secondary-500 text-xs underline"
									>
										Voir plus
									</Link>
								)}*/}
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
