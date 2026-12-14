import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { ARTICLES_LANGUAGE, ARTICLES_PAGE_PATH } from "@/lib/seo/articles";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("articles");
	const title = generatePageTitle({ title: t("title") });
	const description = t("description");

	return {
		title: {
			absolute: title,
			template: generatePageTitle(),
		},
		description,
		...generateSocialMetadata({
			title,
			description,
			url: ARTICLES_PAGE_PATH,
			locale: ARTICLES_LANGUAGE,
		}),
	};
}



export default function ArticlesLayout(
	{ children }: LayoutProps<"/[locale]/articles">
) {
	return (
		<div className="my-16">
			{children}
		</div>
	);
}