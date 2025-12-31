import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	output: "standalone",
	images: {
		formats: ["image/webp"],
		remotePatterns: [
			{
				protocol: "http",
				hostname: process.env.NEXT_PUBLIC_API_URL || "localhost",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "methodical-duck-ca2f6d2bfe.media.strapiapp.com",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
