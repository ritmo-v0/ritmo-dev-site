import { generateSocialMetadata } from "@/lib/seo/utils";

// Types & Interfaces
import type { Metadata } from "next";

// Constants & Variables
import { OG_IMAGE_PATH } from "@/lib/seo/images";
const title = "新分頁";
const description = "It's MyGO!!!!!";
const url = "/mygo";

// Metadata
export const metadata: Metadata = {
	title: { absolute: title },
	description,
	...generateSocialMetadata({
		title,
		description,
		url,
		images: [`${url}${OG_IMAGE_PATH}`],
	}),
	robots: {
		index: false,
		follow: false,
	},
};



export default function MyGOLayout(
	{ children }: LayoutProps<"/[locale]/mygo">
) {
	return children;
}