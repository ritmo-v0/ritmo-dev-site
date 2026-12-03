import { getArticles } from "@/lib/article/utils";

// Types & Interfaces
import type { NoteOverview } from "@/lib/article/types";

// Constants & Variables
import { PAGE_TITLE_SUFFIX } from "@/lib/seo/utils";

// Route Segment Config
export const revalidate = 86400;  // 1d



export async function GET() {
	const articles = await getArticles();
	const llmsTxt = [
		`# ${PAGE_TITLE_SUFFIX}`,
		"> Ritmo（里莫）的個人網站，以繁體中文撰寫的文章為主。",
		"## Articles",
		"遊記、開發筆記、作品雜感，以及其他種種。每篇文章都有 Markdown 版本，也可以對文章網址送出 `Accept: text/markdown` 取得。",
		articles.map(toListItem).join("\n"),
	].join("\n\n");

	return new Response(`${llmsTxt}\n`, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
}

function toListItem(article: NoteOverview) {
	const title = article.title.replace(/[[\]]/g, "\\$&");
	const description = article.content.replace(/\s+/g, " ").trim();
	const link = `[${title}](articles/${article.shortId}.md)`;

	return `- ${link}${description ? `: ${description}` : ""}`;
}