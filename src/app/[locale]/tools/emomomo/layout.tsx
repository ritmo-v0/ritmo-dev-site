import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { ICON_APPLE_PATH, ICON_PATH } from "@/lib/seo/images";
import { getToolImagePath, getToolPath } from "@/lib/seo/tools";
const TOOL_ID = "emomomo";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("tools.emomomo");
	const title = t("title");
	const description = t("description");
	const url = getToolPath(TOOL_ID);

	return {
		title,
		description,
		...generateSocialMetadata({
			title: generatePageTitle({ title }),
			description,
			url,
			images: [getToolImagePath(TOOL_ID)],
		}),
		icons: {
			icon: [{ url: `${url}${ICON_PATH}` }],
			apple: [{ url: `${url}${ICON_APPLE_PATH}` }],
		},
	};
}



export default async function EmomomoLayout(
	{ children }: LayoutProps<"/[locale]/tools/emomomo">
) {
	return children;
}