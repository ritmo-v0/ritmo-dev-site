import { getBaseUrl } from "@/lib/utils";

// Types & Interfaces
import type { Metadata } from "next";
import type { BreadcrumbList } from "schema-dts";
type AlternateURLs = NonNullable<Metadata["alternates"]>;
type OpenGraph = NonNullable<Metadata["openGraph"]>;
type OpenGraphType = Extract<OpenGraph, { type: unknown }>["type"];

type PageTitleProps = {
	title?: string;
	suffix?: string;
};

// Constants & Variables
import { WEBSITE_NAME } from ".";
import { OG_IMAGE_PATH } from "./images";
import { DEFAULT_LOCALE } from "@/lib/i18n/constants";
const ORIGIN = getBaseUrl().origin;



export function generatePageTitle({
	title = "%s",
	suffix = WEBSITE_NAME
}: Partial<PageTitleProps> = {}): string {
	return `${title} - ${suffix}`;
}

export function generateSocialMetadata<T extends OpenGraphType = "website">({
	type = "website" as T,
	title,
	description,
	url,
	images = OG_IMAGE_PATH,
	locale = DEFAULT_LOCALE,
	alternates,
	...openGraph
}: Partial<Extract<OpenGraph, { type: T }> & {
	alternates: Omit<AlternateURLs, "canonical">;
}> & { type?: T }): Partial<Metadata> {
	const ogLocale = locale.replace("-", "_");

	return {
		alternates: {
			canonical: url,
			languages: {
				// TODO: Add locales when migrating to localPrefix: "asNeeded"
				"x-default": url,
			},
			...alternates,
		},
		openGraph: {
			...openGraph,
			type,
			title,
			description,
			url,
			images,
			siteName: WEBSITE_NAME,
			locale: ogLocale,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images,
			site: "@ritmo_v0",
			siteId: "904003428262723584",
			creator: "@ritmo_v0",
			creatorId: "904003428262723584",
		},
	};
}

export function generateBreadcrumbJsonLd(
	items: Array<{ name: string, url?: string }>
): BreadcrumbList {
	return {
		"@type": "BreadcrumbList",
		itemListElement: [{ name: WEBSITE_NAME, url: ORIGIN }, ...items].map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}