import type { Metadata } from "next";
import { Overpass_Mono } from "next/font/google";
import { Providers } from "@/providers/index";
import { Navbar } from "@/src/components/layout/navbar";
import { SidebarIndex } from "@/src/components/layout/sidebar";
import "@/assets/styles/globals.css";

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
		<html lang="en">
			<body
				className={`${overpassMono.variable} antialiased md:grid md:grid-cols-[auto_1fr]`}
			>
				<Navbar />
				<SidebarIndex />
				<Providers>
					<main className="flex min-w-0">{children}</main>
				</Providers>
			</body>
		</html>
	);
}
