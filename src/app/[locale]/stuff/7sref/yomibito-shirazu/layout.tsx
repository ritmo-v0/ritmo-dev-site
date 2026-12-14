import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import {
	YOMIBITO_SHIRAZU_DESCRIPTION,
	YOMIBITO_SHIRAZU_TITLE,
} from "@/lib/7sref/yomibito-shirazu";
import { OG_IMAGE_PATH } from "@/lib/seo/images";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("stuff.7sref");
	const title = YOMIBITO_SHIRAZU_TITLE;
	const suffix = t("title");
	const description = YOMIBITO_SHIRAZU_DESCRIPTION;
	const url = "/stuff/7sref/yomibito-shirazu";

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



export default function YomibitoShirazuLayout(
	{ children }: LayoutProps<"/[locale]/stuff/7sref/yomibito-shirazu">
) {
	return children;
}