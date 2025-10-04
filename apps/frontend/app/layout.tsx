import type { Metadata } from "next";
import "./globals.css";
import { Overpass_Mono } from "next/font/google";
import { SidebarIndex } from "@/components/layout/sidebar";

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
				className={`${overpassMono.variable} antialiased grid grid-cols-[auto_1fr]`}
			>
				<SidebarIndex />
				<main className="flex min-w-0">{children}</main>
			</body>
		</html>
	);
}
