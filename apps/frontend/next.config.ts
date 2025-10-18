import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			new URL(
				`${process.env.NEXT_PUBLIC_BASE_API_URL}/**` ||
					"http://localhost:1337/**",
			),
		],
	},
};

export default nextConfig;
