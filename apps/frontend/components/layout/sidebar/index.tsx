import Image from "next/image";
import Link from "next/link";

export function SidebarIndex() {
	return (
		<nav className="hidden md:grid sticky w-64 min-h-screen py-14">
			<div className="flex flex-col items-center">
				<div className="flex flex-col gap-7">
					<Link href="/">
						<Image src="/image/logo.webp" alt="Logo" width={180} height={50} />
					</Link>
					<div className="flex flex-col">
						{/*TODO dropdown menu on travaux,textes,Expositions*/}
						<Link href="/works">Travaux</Link>
						<Link href="/texts">Textes</Link>
						<Link href="/exhibitions">Expositions</Link>
					</div>
					<div className="flex flex-col">
						<Link href="/about">A propos</Link>
						<Link href="/contact">Contact</Link>
						<Link href="/instagram">Instagram</Link>
					</div>
				</div>
			</div>
		</nav>
	);
}
