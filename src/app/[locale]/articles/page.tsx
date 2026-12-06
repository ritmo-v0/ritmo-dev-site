import { getTranslations } from "next-intl/server";
import { getArticles } from "@/lib/article/utils";
import { tryCatch } from "@/lib/try-catch";

// Components & UI
import { ArticleList } from "@/components/main/articles/list";
import { JsonLd } from "@/components/json-ld";

// Constants & Variables
import {
	ARTICLES_LANGUAGE,
	generateArticlesPageJsonLd,
	generateBlogJsonLd,
} from "@/lib/seo/articles";



export default async function ArticlesPage() {
	const t = await getTranslations("articles");
	const title = t("title");
	const description = t("description");

	const { data: articles, error } = await tryCatch(getArticles());
	if (error) throw error;

	const ARTICLES_PAGE_JSON_LD = generateArticlesPageJsonLd({ title, description });
	const BLOG_JSON_LD = generateBlogJsonLd({ title, description, articles });

	return (
		<main lang={ARTICLES_LANGUAGE} className="pt-8 lg:pt-24">
			<JsonLd data={[ARTICLES_PAGE_JSON_LD, BLOG_JSON_LD]} />
			<h1 className="sr-only">{title}</h1>
			<ArticleList articles={articles} />
		</main>
	);
}