"use client";

import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/src/utils/cn";

const path = [
	{
		name: "Travaux",
		href: "/works",
	},
	{
		name: "Expositions",
		href: "/exhibitions",
	},
	{
		name: "Textes",
		href: "/texts",
	},
	{
		name: "A propos",
		href: "/about",
	},
	{
		name: "Contact",
		href: "/contact",
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/paulkrulic",
	},
];

export function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const navRef = useRef<HTMLElement>(null);

	const handleContactClick = () => {
		setIsOpen(false);
		setTimeout(() => {
			document.getElementById("contact-form")?.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}, 100);
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (navRef.current && !navRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		}

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen]);

	return (
		<nav ref={navRef} className="sticky top-0 z-50 w-full bg-white md:hidden">
			<div
				className="flex h-18 items-center justify-between px-5"
				style={{ borderBottom: "0.5px solid" }}
			>
				<Link href="/">
					<Image src="/image/logo.webp" alt="Logo" width={160} height={42} />
				</Link>

				<Button
					variant="ghost"
					size="icon-md"
					onClick={() => setIsOpen(!isOpen)}
				>
					<MenuIcon className="h-6 w-6" />
				</Button>
			</div>

			<div
				className={cn(
					"absolute right-0 left-0 w-full overflow-hidden bg-white transition-all duration-200 ease-in-out md:hidden",
					isOpen ? "max-h-screen" : "max-h-0",
				)}
				style={{ borderTop: "0.5px solid" }}
			>
				<ul className="flex flex-col gap-2 p-4 font-medium">
					{path.map((item) => (
						<li key={item.name}>
							{item.name === "Contact" ? (
								<button
									type="button"
									onClick={handleContactClick}
									className="text-left"
								>
									{item.name}
								</button>
							) : (
								<Link
									href={item.href}
									target={item.name === "Instagram" ? "_blank" : "_self"}
									onClick={() => setIsOpen(false)}
								>
									{item.name}
								</Link>
							)}
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
