import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getArticle } from "@/lib/article/utils";
import { tryCatch } from "@/lib/try-catch";

// Components & UI
import { ArticleHeader } from "@/components/main/articles/header";
import { MarkdownAsync } from "@/components/typography/markdown/async";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/json-ld";

// Constants & Variables
import { generateBreadcrumbJsonLd } from "@/lib/seo/utils";
import {
	ARTICLES_LANGUAGE,
	ARTICLES_PAGE_URL,
	generateBlogPostingJsonLd,
	generateBlogPostingPageJsonLd,
} from "@/lib/seo/articles";



export default async function ArticlePage(
	{ params }: PageProps<"/[locale]/articles/[articleId]">
) {
	const { articleId } = await params;

	const [t, { data: article, error }] = await Promise.all([
		getTranslations("articles"),
		tryCatch(getArticle(articleId)),
	]);
	if (error) notFound();

	const { content, metadata } = article;
	const BLOG_POSTING_PAGE_JSON_LD = generateBlogPostingPageJsonLd({ articleId });
	const BLOG_POSTING_JSON_LD = generateBlogPostingJsonLd({ articleId, metadata });
	const BREADCRUMB_JSON_LD = generateBreadcrumbJsonLd([
		{ name: t("title"), url: ARTICLES_PAGE_URL },
		{ name: metadata.title },
	]);

	return (
		<Container
			lang={ARTICLES_LANGUAGE}
			render={<main />}
			width={720}
		>
			<JsonLd data={[BLOG_POSTING_PAGE_JSON_LD, BLOG_POSTING_JSON_LD, BREADCRUMB_JSON_LD]} />
			<article className="grid grid-cols-1 gap-16">
				<ArticleHeader
					metadata={metadata}
					description={<MarkdownAsync>{metadata.description}</MarkdownAsync>}
				/>
				<div className="text-foreground/80">
					<MarkdownAsync disallowedElements={["h1"]}>
						{content}
					</MarkdownAsync>
				</div>
			</article>
		</Container>
	);
}