import { getBaseUrl } from "@/lib/utils";
import { getArticles } from "@/lib/article/utils";
import { getArticleUrl } from "@/lib/seo/articles";

// Types & Interfaces
import type { MetadataRoute } from "next";

// Constants & Variables
import { ARTICLES_PAGE_URL } from "@/lib/seo/articles";
import { TOOLS_PAGE_PATH } from "@/lib/seo/tools";

// Route Segment Config
export const revalidate = 86400;  // 1d



export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const ORIGIN = getBaseUrl().origin;

	const articles = await getArticles();
	const articleUrls = articles.map(article => ({
		url: getArticleUrl(article.shortId),
		lastModified: new Date(article.lastchangeAt),
		changeFrequency: "yearly" as const,
		priority: 0.9,
	}));
	const articlesLastModified = articleUrls.reduce<Date | undefined>(
		(latest, { lastModified }) => (
			!latest || lastModified > latest ? lastModified : latest
		),
		undefined,
	);

	return [
		{
			url: ORIGIN,
			lastModified: new Date(),
			changeFrequency: "yearly",
			priority: 1,
		},

		// # articles/*
		{
			url: ARTICLES_PAGE_URL,
			lastModified: articlesLastModified,
			changeFrequency: "monthly",
			priority: 0.9,
		},
		...articleUrls,

		// # tools/*
		{
			url: `${ORIGIN}${TOOLS_PAGE_PATH}`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "monthly",
			priority: 0.6,
		},
		{
			url: `${ORIGIN}${TOOLS_PAGE_PATH}/emomomo`,
			lastModified: new Date("2026-04-24"),
			changeFrequency: "yearly",
			priority: 0.6,
		},
		{
			url: `${ORIGIN}${TOOLS_PAGE_PATH}/tempus`,
			lastModified: new Date("2026-10-18"),
			changeFrequency: "yearly",
			priority: 0.6,
		},

		// # stuff/*
		// Iroduku Pilgrimage
		{
			url: `${ORIGIN}/stuff/iroduku-pgm`,
			lastModified: new Date("2026-04-17"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		// 7sRef
		{
			url: `${ORIGIN}/stuff/7sref`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${ORIGIN}/stuff/7sref/arg`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${ORIGIN}/stuff/7sref/yomibito-shirazu`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${ORIGIN}/stuff/7sref/xaleidscopix`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${ORIGIN}/stuff/7sref/refrain`,
			lastModified: new Date("2026-04-10"),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		// Other
		{
			url: `${ORIGIN}/stuff/inm-clock`,
			lastModified: new Date("2025-05-14T19:19:00.810"),
			changeFrequency: "yearly",
			priority: 0.114514,
		},
	];
}