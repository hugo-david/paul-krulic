"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Collapsible } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { aboutQueries } from "@/queries/about-query";
import { exhibitionQueries } from "@/queries/exhibition-query";
import { textQueries } from "@/src/queries/text-query";
import { workQueries } from "@/src/queries/work/queries";
import { getStrapiMediaUrl } from "@/src/utils/strapi-media-url";
import { cn } from "@/utils/cn";

const seeMoreLinkClassname =
	"mt-1 mb-4 font-semibold text-secondary-500 text-xs underline underline-offset-3";
const itemLinkClassname =
	"text-secondary-500 text-xs hover:underline hover:underline-offset-3 truncate";
const activeLinkClassname = "font-semibold underline underline-offset-3";

export function SidebarIndex() {
	const pathname = usePathname();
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
	const { data: about } = useQuery(aboutQueries.list());

	const cvUrl = getStrapiMediaUrl(about?.data?.cv?.url);
	const portfolioUrl = getStrapiMediaUrl(about?.data?.portfolio?.url);

	// Ouvre automatiquement le collapsible correspondant à la page active
	useEffect(() => {
		if (pathname.startsWith("/works")) {
			setOpenCollapsible("travaux");
		} else if (pathname.startsWith("/texts")) {
			setOpenCollapsible("textes");
		} else if (pathname.startsWith("/exhibitions")) {
			setOpenCollapsible("expositions");
		} else if (pathname.startsWith("/about")) {
			setOpenCollapsible("apropos");
		}
	}, [pathname]);

	const handleContactClick = () => {
		setTimeout(() => {
			document.getElementById("contact-form")?.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}, 100);
	};

	return (
		<nav className="sticky top-0 z-0 hidden max-h-screen w-64 flex-col gap-10 self-start overflow-y-auto px-10 py-14 md:flex">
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
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase hover:underline hover:underline-offset-3">
							Travaux
						</Collapsible.Trigger>
						<Collapsible.Content>
							{works?.data.map((work) => (
								<Link
									key={work.documentId}
									href={`/works/${work.documentId}`}
									className={cn(
										itemLinkClassname,
										pathname === `/works/${work.documentId}` &&
											activeLinkClassname,
									)}
								>
									{work.title}
								</Link>
							))}
							<Link href="/works" className={seeMoreLinkClassname}>
								Voir tout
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
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase hover:underline hover:underline-offset-3">
							Textes
						</Collapsible.Trigger>
						<Collapsible.Content>
							{texts?.data.map((text) => (
								<Link
									key={text.id}
									href={`/texts/${text.documentId}`}
									className={cn(
										itemLinkClassname,
										pathname === `/texts/${text.documentId}` &&
											activeLinkClassname,
									)}
								>
									{text.title}
								</Link>
							))}
							<Link href="/texts" className={seeMoreLinkClassname}>
								Voir tout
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
						<Collapsible.Trigger className="cursor-pointer font-medium uppercase hover:underline hover:underline-offset-3">
							Expositions
						</Collapsible.Trigger>
						<Collapsible.Content>
							{exhibitions?.data.map((exposition) => (
								<Link
									key={exposition.documentId}
									href={`/exhibitions/${exposition.documentId}`}
									className={cn(
										itemLinkClassname,
										pathname === `/exhibitions/${exposition.documentId}` &&
											activeLinkClassname,
									)}
								>
									{exposition.title}
								</Link>
							))}
							<Link href="/exhibitions" className={seeMoreLinkClassname}>
								Voir tout
							</Link>
						</Collapsible.Content>
					</Collapsible>
				)}
			</div>

			<div className="flex flex-col gap-1.5">
				<Collapsible
					className="w-full"
					open={openCollapsible === "apropos"}
					onOpenChange={(isOpen) =>
						setOpenCollapsible(isOpen ? "apropos" : null)
					}
				>
					<Collapsible.Trigger className="cursor-pointer font-medium uppercase hover:underline hover:underline-offset-3">
						A propos
					</Collapsible.Trigger>
					<Collapsible.Content>
						<Link
							href="/about"
							className={cn(
								itemLinkClassname,
								pathname === "/about" && activeLinkClassname,
							)}
						>
							Biographie
						</Link>
						{cvUrl && (
							<a
								href={cvUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={itemLinkClassname}
							>
								Télécharger mon CV
							</a>
						)}
						{portfolioUrl && (
							<a
								href={portfolioUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={itemLinkClassname}
							>
								Télécharger mon portfolio
							</a>
						)}
					</Collapsible.Content>
				</Collapsible>

				<button
					type="button"
					onClick={handleContactClick}
					className="text-left uppercase hover:underline hover:underline-offset-3"
				>
					Contact
				</button>

				<Link
					href={
						"https://www.instagram.com/paulkrulic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
					}
					target="_blank"
					rel="noopener noreferrer"
					className="text-left uppercase hover:underline hover:underline-offset-3"
				>
					Instagram
				</Link>
			</div>
		</nav>
	);
}
