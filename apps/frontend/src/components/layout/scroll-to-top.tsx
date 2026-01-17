"use client";

import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="flex justify-end pr-4">
			<button
				type="button"
				onClick={scrollToTop}
				className="flex items-center gap-1 text-primary-500 text-sm hover:cursor-pointer hover:underline hover:underline-offset-3"
			>
				Haut
				<ArrowUp strokeWidth={1} size={16} />
			</button>
		</div>
	);
}
