"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Collapsible } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { exhibitionQueries } from "@/queries/exhibition-query";
import { textQueries } from "@/src/queries/text-query";
import { workQueries } from "@/src/queries/work/queries";

const seeMoreLinkClassname =
	"mt-1 mb-4 font-semibold text-secondary-500 text-xs underline";
const itemLinkClassname = "text-secondary-500 text-xs hover:underline";

export function SidebarIndex() {
	const [openCollapsible, setOpenCollapsible] = useState<string | null>(null);
	const { data: works, isPending: isWorkPending } = useQuery(
		workQueries.menu(),
	);
	const { data: texts, isPending: isTextPending } = useQuery(
		textQueries.list(),
	);
	const { data: exhibitions, isPending: isExhibitionPending } = useQuery(
		exhibitionQueries.menu(),
	);

	const handleContactClick = () => {
		setTimeout(() => {
			document.getElementById("contact-form")?.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}, 100);
	};

	return (
		<nav className="z-0 hidden w-64 flex-col gap-10 px-10 py-14 md:flex">
			<Link href="/">
				<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
			</Link>

			<div className="flex flex-col gap-1.5">
				{isWorkPending ? (
					<Skeleton className="h-4 w-full" />
				) : (
					<Collapsible
						className="w-full"
						open={openCollapsible === "travaux"}
						onOpenChange={(isOpen) =>
							setOpenCollapsible(isOpen ? "travaux" : null)
						}
					>
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
							Travaux
						</Collapsible.Trigger>
						<Collapsible.Content>
							{works?.data.map((work) => (
								<Link
									key={work.documentId}
									href={`/works/${work.documentId}`}
									className={itemLinkClassname}
								>
									{work.title}
								</Link>
							))}
							<Link href="/works" className={seeMoreLinkClassname}>
								Voir plus
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}

				{isTextPending ? (
					<Skeleton className="h-4 w-full" />
				) : (
					<Collapsible
						className="w-full"
						open={openCollapsible === "textes"}
						onOpenChange={(isOpen) =>
							setOpenCollapsible(isOpen ? "textes" : null)
						}
					>
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
							Textes
						</Collapsible.Trigger>
						<Collapsible.Content>
							{texts?.data.map((text) => (
								<Link
									key={text.id}
									href={`/texts/${text.documentId}`}
									className={itemLinkClassname}
								>
									{text.title}
								</Link>
							))}
							<Link href="/texts" className={seeMoreLinkClassname}>
								Voir plus
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}

				{isExhibitionPending ? (
					<Skeleton className="h-6 w-full" />
				) : (
					<Collapsible
						className="w-full"
						open={openCollapsible === "expositions"}
						onOpenChange={(isOpen) =>
							setOpenCollapsible(isOpen ? "expositions" : null)
						}
					>
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase">
							Expositions
						</Collapsible.Trigger>
						<Collapsible.Content>
							{exhibitions?.data.map((exposition) => (
								<Link
									key={exposition.documentId}
									href={`/exhibitions/${exposition.documentId}`}
									className={itemLinkClassname}
								>
									{exposition.title}
								</Link>
							))}
							<Link href="/exhibitions" className={seeMoreLinkClassname}>
								Voir plus
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}
			</div>

			<div className="flex flex-col gap-1.5">
				<Link href="/about" className="uppercase hover:underline">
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
