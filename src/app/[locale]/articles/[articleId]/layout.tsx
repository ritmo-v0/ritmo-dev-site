import { getTranslations } from "next-intl/server";
import { getArticle, getArticles } from "@/lib/article/utils";
import { getArticlePath } from "@/lib/seo/articles";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { PERSON_NAME } from "@/lib/seo";
import { ARTICLES_LANGUAGE } from "@/lib/seo/articles";

// Metadata
export async function generateMetadata(
	{ params }: LayoutProps<"/[locale]/articles/[articleId]">
): Promise<Metadata> {
	try {
		const articleId = (await params).articleId;
		const article = await getArticle(articleId);
		const title = article.metadata.title;
		const description = article.metadata.description;
		const url = getArticlePath(articleId);

		return {
			title,
			description,
			keywords: article.metadata.tags,
			...generateSocialMetadata({
				type: "article",
				title: generatePageTitle({ title }),
				description,
				url,
				images: article.metadata.image,
				authors: [PERSON_NAME],
				publishedTime: new Date(article.metadata.publishedAt).toISOString(),
				modifiedTime: new Date(article.metadata.updatedAt).toISOString(),
				tags: article.metadata.tags,
				locale: ARTICLES_LANGUAGE,
				alternates: {
					types: { "text/markdown": `${url}.md` },
				},
			}),
		};
	} catch {
		const t = await getTranslations("articles.not_found");
		return {
			title: t("title"),
			robots: {
				index: false,
				follow: false,
			},
		};
	}
}

// Static Params
export async function generateStaticParams() {
	const articles = await getArticles();
	return articles.map(article => ({ articleId: article.shortId }));
}

// Route Segment Config
export const revalidate = 86400;  // 1d



export default function ArticleLayout(
	{ children }: LayoutProps<"/[locale]/articles/[articleId]">
) {
	return children;
}