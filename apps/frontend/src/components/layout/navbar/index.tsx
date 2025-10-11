import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../design-system/button";

export function Navbar() {
	return (
		<nav className="sticky md:hidden h-18 border-b border-back w-full flex items-center justify-between px-5">
			<Link href="/">
				<Image src="/image/logo.webp" alt="Logo" width={160} height={42} />
			</Link>

			<Button variant="ghost" size="icon-md" className="hover:bg-transparent">
				<MenuIcon className="w-6 h-6" />
			</Button>
		</nav>
	);
}
