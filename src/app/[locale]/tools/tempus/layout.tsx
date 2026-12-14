import { getTranslations } from "next-intl/server";
import { generatePageTitle, generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { getToolImagePath, getToolPath } from "@/lib/seo/tools";
const TOOL_ID = "tempus";

// Metadata
export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("tools.tempus");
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
	};
}



export default async function TempusLayout(
	{ children }: LayoutProps<"/[locale]/tools/tempus">
) {
	return children;
}