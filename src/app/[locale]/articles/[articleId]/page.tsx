import { cn } from "cn";
import { getArticle } from "@/lib/article/utils";
import { tryCatch } from "@/lib/try-catch";

// Components & UI
import { ArticleHeader } from "@/components/main/articles/header";
import { Markdown } from "@/components/typography/markdown";
import { MarkdownAsync } from "@/components/typography/markdown-async";
import { JsonLd } from "@/components/json-ld";

// Constants & Variables
import {
	ARTICLES_LANGUAGE,
	generateArticleJsonLd,
	generateArticlePageJsonLd,
} from "@/lib/seo/articles";



export default async function ArticlePage(
	{ params }: PageProps<"/[locale]/articles/[articleId]">
) {
	const { articleId } = await params;

	const { data: article, error } = await tryCatch(getArticle(articleId));
	if (error) throw error;

	const { content, metadata } = article;
	const ARTICLE_PAGE_JSON_LD = generateArticlePageJsonLd({ articleId });
	const ARTICLE_JSON_LD = generateArticleJsonLd({ articleId, metadata });

	return (
		<main lang={ARTICLES_LANGUAGE}>
			<JsonLd data={[ARTICLE_PAGE_JSON_LD, ARTICLE_JSON_LD]} />
			<article className="grid grid-cols-1 gap-12">
				<ArticleHeader
					metadata={metadata}
					description={<Markdown>{metadata.description}</Markdown>}
				/>
				<div className={cn(
					"text-foreground/80",
					"*:[h2]:mb-4 *:[h2]:pb-2 *:[h2]:border-b",
					"[&>section[data-footnotes]]:mt-10",
					"[&>section[data-footnotes]]:pt-8",
					"[&>section[data-footnotes]]:border-t",
				)}>
					<MarkdownAsync disallowedElements={["h1"]}>
						{content}
					</MarkdownAsync>
				</div>
			</article>
		</main>
	);
}