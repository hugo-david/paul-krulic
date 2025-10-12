"use client";

import { useQuery } from "@tanstack/react-query";
import { aboutQueries } from "@/src/queries/about-query";

export default function AboutPage() {
	const { data } = useQuery(aboutQueries.list());
	console.log(data);
	return (
		<div>
			<h1>About</h1>
			<p>This is the about page.</p>
		</div>
	);
}
