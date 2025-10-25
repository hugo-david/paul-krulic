"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { Collapsible } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { textQueries } from "@/src/queries/text-query";

export function SidebarIndex() {
	const works = ["Projet 1", "Projet 2", "Projet 3", "Projet 4", "Projet 5"];
	const { data: texts, isPending: isTextsPending } = useQuery(
		textQueries.list(),
	);

	return (
		<nav className="sticky hidden min-h-screen w-64 flex-col gap-10 px-10 py-14 md:flex">
			<Link href="/">
				<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
			</Link>

			<div className="flex flex-col gap-1.5">
				<Collapsible className="w-full">
					<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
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
						<Link
							href="/works"
							className="mt-1 font-semibold text-secondary-500 text-xs underline"
						>
							Voir plus
						</Link>
					</Collapsible.Content>
				</Collapsible>

				{isTextsPending ? (
					<Skeleton className="h-6 w-full" />
				) : (
					<Collapsible className="w-full">
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
							Textes
						</Collapsible.Trigger>
						<Collapsible.Content>
							{texts?.data.map((text) => (
								<Link
									key={text.id}
									href={`/texts/${text.documentId}`}
									className="text-secondary-500 text-xs hover:underline"
								>
									{text.title}
								</Link>
							))}
							<Link
								href="/texts"
								className="mt-1 font-semibold text-secondary-500 text-xs underline"
							>
								Voir plus
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}

				{/*{isExpositionsPending ? (
					<Skeleton className="h-6 w-full" />
				) : (
					<Collapsible className="w-full">
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
						Expositions
						</Collapsible.Trigger>
						<Collapsible.Content>
							{expositions?.data.map((text) => (
								<Link
									key={text.id}
									href={`/texts/${text.id}`}
									className="text-secondary-500 text-xs hover:underline"
								>
									{text.title}
								</Link>
							))}
							<Link
								href="/texts"
								className="mt-1 font-semibold text-secondary-500 text-xs underline"
							>
								Voir plus
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}*/}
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
		</nav>
	);
}
