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
				hostname: "staging.admin.paulkrulic.com",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "admin.paulkrulic.com",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
