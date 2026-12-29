import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { REFRAIN_DESCRIPTION, REFRAIN_TITLE } from "@/lib/7sref/refrain";
import { OG_IMAGE_PATH } from "@/lib/seo/images";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("stuff.7sref");
	const title = REFRAIN_TITLE;
	const suffix = t("title");
	const description = REFRAIN_DESCRIPTION;
	const url = "/stuff/7sref/refrain";

	return {
		title,
		description,
		...generateSocialMetadata({
			title: generatePageTitle({ title, suffix }),
			description,
			url,
			images: [`${url}${OG_IMAGE_PATH}`],
		}),
	};
}



export default function RefrainLayout(
	{ children }: LayoutProps<"/[locale]/stuff/7sref/refrain">
) {
	return children;
}