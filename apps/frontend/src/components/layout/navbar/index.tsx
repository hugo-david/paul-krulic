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
		href: "/expositions",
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
		<nav ref={navRef} className="sticky top-0 z-50 md:hidden w-full bg-white">
			<div
				className="h-18 flex items-center justify-between px-5"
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
					<MenuIcon className="w-6 h-6" />
				</Button>
			</div>

			<div
				className={cn(
					"absolute left-0 right-0 w-full bg-white overflow-hidden transition-all duration-200 ease-in-out md:hidden",
					isOpen ? "max-h-screen" : "max-h-0",
				)}
				style={{ borderTop: "0.5px solid" }}
			>
				<ul className="flex flex-col p-4 gap-2 font-medium">
					{path.map((path) => (
						<li key={path.name}>
							<Link
								href={path.href}
								target={path.name === "Instagram" ? "_blank" : "_self"}
							>
								{path.name}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
}
