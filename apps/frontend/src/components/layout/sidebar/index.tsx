"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { Collapsible } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { textQueries } from "@/src/queries/text-query";
import { workQueries } from "@/src/queries/work/queries";

export function SidebarIndex() {
	const { data: works, isPending: isWorksPending } = useQuery(
		workQueries.menu(),
	);

	const { data: texts, isPending: isTextsPending } = useQuery(
		textQueries.list(),
	);

	// const {data: exhibitions, isPending: isExhibitionsPending} = useQuery(
	// 	workQueries.exhibitions(),
	// );

	const handleContactClick = () => {
		setTimeout(() => {
			document.getElementById("contact-form")?.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}, 100);
	};

	return (
		<nav className="sticky top-0 z-0 hidden min-h-screen w-64 flex-col gap-10 px-10 py-14 md:flex">
			<Link href="/">
				<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
			</Link>

			<div className="flex flex-col gap-1.5">
				{isWorksPending ? (
					<Skeleton className="h-4 w-full" />
				) : (
					<Collapsible className="w-full">
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
							Works
						</Collapsible.Trigger>
						<Collapsible.Content>
							{works?.data.map((work) => (
								<Link
									key={work.documentId}
									href={`/works/${work.documentId}`}
									className="text-secondary-500 text-xs hover:underline"
								>
									{work.title}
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
				)}

				{isTextsPending ? (
					<Skeleton className="h-4 w-full" />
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

				<button
					type="button"
					onClick={handleContactClick}
					className="text-left uppercase hover:underline"
				>
					Contact
				</button>

				<Link
					href={
						"https://www.instagram.com/paulkrulic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
					}
					target="_blank"
					rel="noopener noreferrer"
					className="text-left uppercase hover:underline"
				>
					Instagram
				</Link>
			</div>
		</nav>
	);
}
