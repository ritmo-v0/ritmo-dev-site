import { getTranslations } from "next-intl/server";
import { getArticles } from "@/lib/article/utils";
import { tryCatch } from "@/lib/try-catch";

// Components & UI
import { ArticleList } from "@/components/main/articles/list";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/json-ld";

// Constants & Variables
import { generateBreadcrumbJsonLd } from "@/lib/seo/utils";
import {
	ARTICLES_LANGUAGE,
	generateBlogJsonLd,
	generateBlogPageJsonLd,
} from "@/lib/seo/articles";

// Route Segment Config
export const revalidate = 86400;  // 1d



export default async function ArticlesPage() {
	const t = await getTranslations("articles");
	const title = t("title");
	const description = t("description");

	const { data: articles, error } = await tryCatch(getArticles());
	if (error) throw error;

	const BLOG_PAGE_JSON_LD = generateBlogPageJsonLd({ title, description });
	const BLOG_JSON_LD = generateBlogJsonLd({ title, description, articles });
	const BREADCRUMB_JSON_LD = generateBreadcrumbJsonLd([{ name: title }]);

	return (
		<Container
			lang={ARTICLES_LANGUAGE}
			className="pt-8 lg:pt-24"
			render={<main />}
			width={720}
		>
			<JsonLd data={[BLOG_PAGE_JSON_LD, BLOG_JSON_LD, BREADCRUMB_JSON_LD]} />
			<h1 className="sr-only">{title}</h1>
			<ArticleList articles={articles} />
		</Container>
	);
}