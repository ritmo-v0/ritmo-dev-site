import createNextIntlPlugin from "next-intl/plugin";

// Types & Interfaces
import type { NextConfig } from "next";

// Constants & Variables
import { CSP_HEADER_VALUE } from "@/lib/csp";

// Config
const config: NextConfig = {
	headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Strict-Transport-Security",
						value: "max-age=63072000; includeSubDomains; preload"
					},
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Content-Security-Policy",
						value: CSP_HEADER_VALUE,
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
				],
			},
		];
	},
	compiler: {
		removeConsole: process.env.NODE_ENV === "production"
			? { exclude: ["error"] }
			: false,
	},
	devIndicators: false,
	images: {
		remotePatterns: [
			new URL("https://img.ritmo.dev/**"),
			new URL("https://hackmd.io/_uploads/**"),
		],
		deviceSizes: [640, 828, 1080, 1200],
		formats: ["image/webp"],
		minimumCacheTTL: 2678400,  // 31d
		qualities: [75],
	},
	typedRoutes: true,
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
};

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");
export default withNextIntl(config);