import { getBaseUrl } from "@/lib/utils";
import { generatePageTitle } from "./utils";

// Types & Interfaces
import type { Blog, BlogPosting, CollectionPage, WebPage } from "schema-dts";
import type { ArticleMetadata, NoteOverview } from "@/lib/article/types";

// Constants & Variables
import { PERSON_ID, WEBSITE_ID } from ".";
const ORIGIN = getBaseUrl().origin;

export const ARTICLES_ID = `${ORIGIN}/#blog` as const;
export const ARTICLES_PAGE_PATH = "/articles" as const;
export const ARTICLES_PAGE_URL = `${ORIGIN}${ARTICLES_PAGE_PATH}` as const;
export const ARTICLES_PAGE_ID = `${ARTICLES_PAGE_URL}#webpage` as const;
export const ARTICLES_LANGUAGE = "zh-TW" as const;



export function generateBlogPageJsonLd({ title, description }: {
	title: string;
	description: string;
}): CollectionPage {
	return {
		"@type": "CollectionPage",
		"@id": ARTICLES_PAGE_ID,
		name: generatePageTitle({ title }),
		description,
		url: ARTICLES_PAGE_URL,
		inLanguage: ARTICLES_LANGUAGE,
		isPartOf: { "@id": WEBSITE_ID },
		mainEntity: { "@id": ARTICLES_ID },
	};
}

export function generateBlogJsonLd({ title, description, articles }: {
	title: string;
	description: string;
	articles: NoteOverview[];
}): Blog {
	return {
		"@type": "Blog",
		"@id": ARTICLES_ID,
		name: generatePageTitle({ title }),
		description,
		author: { "@id": PERSON_ID },
		publisher: { "@id": PERSON_ID },
		inLanguage: ARTICLES_LANGUAGE,
		blogPost: articles.map(article => generateBlogPostingJsonLd({
			articleId: article.shortId,
			metadata: {
				title: article.title,
				description: article.content,
				tags: article.tags,
				image: article.image,
				createdAt: article.createdAt,
				updatedAt: article.lastchangeAt,
				publishedAt: article.publishedAt,
			},
		})),
		mainEntityOfPage: { "@id": ARTICLES_PAGE_ID },
	};
}

export function generateBlogPostingPageJsonLd({ articleId }: {
	articleId: string;
}): WebPage {
	return {
		"@type": "WebPage",
		"@id": getArticlePageId(articleId),
		url: getArticleUrl(articleId),
		inLanguage: ARTICLES_LANGUAGE,
		isPartOf: { "@id": WEBSITE_ID },
		mainEntity: { "@id": getArticleId(articleId) },
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: ["h1", "[data-description]"],
		},
	};
}

export function generateBlogPostingJsonLd({ articleId, metadata }: {
	articleId: string;
	metadata: ArticleMetadata;
}): BlogPosting {
	return {
		"@type": "BlogPosting",
		"@id": getArticleId(articleId),
		headline: metadata.title,
		description: metadata.description,
		image: metadata.image,
		author: { "@id": PERSON_ID },
		publisher: { "@id": PERSON_ID },
		dateCreated: new Date(metadata.createdAt).toISOString(),
		datePublished: new Date(metadata.publishedAt).toISOString(),
		dateModified: new Date(metadata.updatedAt).toISOString(),
		keywords: metadata.tags.join(","),
		url: getArticleUrl(articleId),
		inLanguage: ARTICLES_LANGUAGE,
		isPartOf: { "@id": ARTICLES_ID },
		mainEntityOfPage: { "@id": getArticlePageId(articleId) },
	};
}

export function getArticlePath(articleId: string) {
	return `${ARTICLES_PAGE_PATH}/${articleId}` as const;
}

export function getArticleUrl(articleId: string) {
	return `${ORIGIN}${getArticlePath(articleId)}` as const;
}

export function getArticlePageId(articleId: string) {
	return `${getArticleUrl(articleId)}#webpage` as const;
}

function getArticleId(articleId: string) {
	return `${getArticleUrl(articleId)}#article` as const;
}