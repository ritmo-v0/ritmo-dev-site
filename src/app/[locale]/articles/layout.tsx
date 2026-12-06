import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Components & UI
import { Container } from "@/components/ui/container";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { ARTICLES_PAGE_PATH } from "@/lib/seo/articles";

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
			locale: "zh_TW",
		}),
	};
}



export default function ArticlesLayout(
	{ children }: LayoutProps<"/[locale]/articles">
) {
	return (
		<Container className="my-16" width={720}>
			{children}
		</Container>
	);
}