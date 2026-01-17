"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function CopyableInfo({ label, value }: { label: string; value: string }) {
	const [showValue, setShowValue] = useState(false);
	const [showCopied, setShowCopied] = useState(false);

	const handleClick = () => {
		if (!showValue) {
			setShowValue(true);
		} else {
			navigator.clipboard.writeText(value);
			setShowCopied(true);
			setTimeout(() => setShowCopied(false), 500);
		}
	};

	return (
		<div className="relative">
			<button type="button" onClick={handleClick} className="text-sm">
				{showValue ? value : label}
			</button>
			{showCopied && (
				<span className="-top-6 -translate-x-1/2 absolute left-1/2 whitespace-nowrap rounded bg-primary-500 px-2 py-1 text-white text-xs">
					Copié !
				</span>
			)}
		</div>
	);
}

export function Footer() {
	return (
		<footer className="relative z-10 flex w-full flex-wrap justify-around gap-2 border-t border-t-primary-500 py-4 text-primary-500">
			<CopyableInfo label="Téléphone" value="06 43 52 48 74" />

			<CopyableInfo label="E-mail" value="paul.krulic2a@gmail.com" />

			<Link
				href={
					"https://www.instagram.com/paulkrulic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
				}
				target="_blank"
				rel="noopener noreferrer"
				className="text-sm hover:underline"
			>
				Instagram
			</Link>

			<p className="text-sm">Webdesign : Pauline Noël</p>

			<p className="text-sm">Développement : Hugo DAVID</p>
		</footer>
	);
}
