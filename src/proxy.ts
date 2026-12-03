import { type NextRequest, NextResponse } from "next/server";
import { isMarkdownPreferred, rewritePath } from "@/lib/negotiation";
import { trackArticleRequest } from "@/lib/negotiation/track";

// next-intl
import createMiddleware from "next-intl/middleware";
import { routing } from "@/lib/i18n/routing";

const i18nMiddleware = createMiddleware(routing);

// Constants & Variables
const ARTICLES_ROUTE = "/articles";
const ARTICLES_CONTENT_ROUTE = "/llms.md/articles";
const { rewrite: rewriteSuffix } = rewritePath<{ articleId: string }>(
	`${ARTICLES_ROUTE}/:articleId.md{x}`,
	`${ARTICLES_CONTENT_ROUTE}/:articleId`
);
const { rewrite: rewriteAccept } = rewritePath<{ articleId: string }>(
	`${ARTICLES_ROUTE}/:articleId`,
	`${ARTICLES_CONTENT_ROUTE}/:articleId`
);



export default function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;

	const suffix = rewriteSuffix(pathname);
	if (suffix) {
		trackArticleRequest(request, {
			articleId: suffix.params.articleId,
			served: "markdown",
			trigger: "suffix",
		});
		return NextResponse.rewrite(new URL(suffix.destination, request.nextUrl));
	}

	const article = rewriteAccept(pathname);
	if (article && isMarkdownPreferred(request)) {
		trackArticleRequest(request, {
			articleId: article.params.articleId,
			served: "markdown",
			trigger: "accept",
		});
		return NextResponse.rewrite(new URL(article.destination, request.nextUrl));
	}

	if (article) trackArticleRequest(request, {
		articleId: article.params.articleId,
		served: "html",
		trigger: "none",
	});

	return i18nMiddleware(request);
}

export const config = {
	matcher: [
		"/((?!api|trpc|_next|_vercel|.*\\..*).*)",
		"/articles/:articleId.md",
		"/articles/:articleId.mdx",
	],
};