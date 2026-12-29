import "@/app/globals.css";
import { cn } from "cn";
import { getBaseUrl } from "@/lib/utils";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// next-intl
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { routing } from "@/lib/i18n/routing";

// Components & UI
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/components/main/providers";
import { Navbar } from "@/components/main/navbar";
import { Footer } from "@/components/main/footer";
import { JsonLd } from "@/components/json-ld";

// Fonts
import localFont from "next/font/local";
import {
	JetBrains_Mono,
	Noto_Sans_JP,
	Noto_Sans_TC,
	Noto_Serif_TC,
} from "next/font/google";
const Allo = localFont({
	src: [
		{ path: "../fonts/Allo.woff2", weight: "100 900", style: "normal" },
		{ path: "../fonts/Allo-Oblique.woff2", weight: "400", style: "italic" },
		{ path: "../fonts/Allo-SemiBoldOblique.woff2", weight: "600", style: "italic" },
	],
	display: "swap",
	variable: "--font-allo",
	adjustFontFallback: false,
	declarations: [
		{ prop: "size-adjust", value: "101%" },
		{ prop: "ascent-override", value: "114.85%" },  // 116.0 ÷ 1.01
		{ prop: "descent-override", value: "28.51%" },  //  28.8 ÷ 1.01
		{ prop: "line-gap-override", value: "0%" },
	],
});
const IbarraRealNova = localFont({
	src: [
		{
			path: "../fonts/IbarraRealNova.woff2",
			style: "normal",
		},
		{
			path: "../fonts/IbarraRealNova-Italic.woff2",
			style: "italic",
		},
	],
	weight: "400 700",
	display: "swap",
	variable: "--font-ibarra-real-nova",
	preload: false,
	adjustFontFallback: false,
	declarations: [
		{ prop: "size-adjust", value: "114.5%" },
		{ prop: "ascent-override", value: "100.52%" },  // 115.1 ÷ 1.145
		{ prop: "descent-override", value: "24.98%" },  //  28.6 ÷ 1.145
		{ prop: "line-gap-override", value: "0%" },
	],
});
const JetBrainsMono = JetBrains_Mono({
	weight: "variable",
	style: ["normal"],
	display: "swap",
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
	preload: false,
});
const NotoSansJP = Noto_Sans_JP({
	weight: "variable",
	style: ["normal"],
	display: "swap",
	subsets: ["latin"],
	variable: "--font-noto-sans-jp",
	preload: false,
});
const NotoSansTC = Noto_Sans_TC({
	weight: "variable",
	style: ["normal"],
	display: "swap",
	subsets: ["latin"],
	variable: "--font-noto-sans-tc",
	preload: false,
});
const NotoSerifTC = Noto_Serif_TC({
	weight: "400",
	style: ["normal"],
	display: "swap",
	subsets: ["latin"],
	variable: "--font-noto-serif-tc",
	preload: false,
});

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import {
	PERSON_JSON_LD,
	WEBSITE_DESCRIPTION,
	WEBSITE_NAME,
	WEBSITE_JSON_LD,
} from "@/lib/seo";
import {
	ICON_APPLE_PATH,
	ICON_DARK_PATH,
	ICON_PATH,
} from "@/lib/seo/images";
const title = WEBSITE_NAME;
const description = WEBSITE_DESCRIPTION;
const url = "/";
const isProd = process.env.NODE_ENV === "production";

// Metadata
export const metadata: Metadata = {
	metadataBase: getBaseUrl(),
	title: {
		default: title,
		template: generatePageTitle(),
	},
	description,
	...generateSocialMetadata({ title, description, url }),
	icons: {
		icon: [
			{ url: ICON_PATH },
			{ url: ICON_DARK_PATH, media: "(prefers-color-scheme: dark)" },
		],
		apple: [{ url: ICON_APPLE_PATH }],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

// Static Params
export function generateStaticParams() {
	return routing.locales.map(locale => ({ locale }));
}



export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
	const locale = await getLocale();

	return (
		<html
			lang={locale}
			data-scroll-behavior="smooth"
			className={cn(
				Allo.variable,
				IbarraRealNova.variable,
				JetBrainsMono.variable,
				NotoSansJP.variable,
				NotoSansTC.variable,
				NotoSerifTC.variable,
			)}
			suppressHydrationWarning
		>
			<head>
				<link rel="describedby" href="/llms.txt" />
				<JsonLd data={[PERSON_JSON_LD, WEBSITE_JSON_LD]} />
			</head>
			<body className="[--navbar-height:--spacing(16)]">
				<NextIntlClientProvider>
					<Providers>
						<div className="grid grid-rows-[1fr_auto] min-h-svh isolate">
							<Navbar />
							<div>{children}</div>
							<Footer />
						</div>
					</Providers>
				</NextIntlClientProvider>
				{isProd && <Analytics />}
				{isProd && <SpeedInsights />}
			</body>
		</html>
	);
}