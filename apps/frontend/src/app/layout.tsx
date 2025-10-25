import type { Metadata } from "next";
import { Overpass_Mono } from "next/font/google";
import { Providers } from "@/providers/index";

import "@/assets/styles/globals.css";
import { cn } from "../utils/cn";

const overpassMono = Overpass_Mono({
	variable: "--font-overpass-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Paul Krulic",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn(overpassMono.variable, "antialiased")}
		>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
