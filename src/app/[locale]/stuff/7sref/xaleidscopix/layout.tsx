import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import {
	XALEIDSCOPIX_DESCRIPTION,
	XALEIDSCOPIX_TITLE,
} from "@/lib/7sref/xaleidscopix";
import { OG_IMAGE_PATH } from "@/lib/seo/images";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("stuff.7sref");
	const title = XALEIDSCOPIX_TITLE;
	const suffix = t("title");
	const description = XALEIDSCOPIX_DESCRIPTION;
	const url = "/stuff/7sref/xaleidscopix";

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



export default function XaleidscopiXLayout(
	{ children }: LayoutProps<"/[locale]/stuff/7sref/xaleidscopix">
) {
	return children;
}