import { after } from "next/server";

// Types & Interfaces
interface ArticleRequest {
	articleId: string;
	served: "html" | "markdown";
	trigger: "suffix" | "accept" | "none";
}

// Constants & Variables
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;
const POSTHOG_TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;



export function trackArticleRequest(
	request: Request,
	{ articleId, served, trigger }: ArticleRequest
) {
	if (!POSTHOG_HOST || !POSTHOG_TOKEN) return;

	const fetchDest = request.headers.get("sec-fetch-dest");
	if (fetchDest && fetchDest !== "document") return;

	const header = (name: string) => request.headers.get(name) ?? "";
	const timestamp = new Date().toISOString();

	after(async () => {
		try {
			const response = await fetch(new URL("/i/v0/e/", POSTHOG_HOST), {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					api_key: POSTHOG_TOKEN,
					event: "article_request",
					distinct_id: crypto.randomUUID(),
					timestamp,
					properties: {
						$process_person_profile: false,
						$geoip_disable: true,
						article_id: articleId,
						served,
						trigger,
						accept: header("accept"),
						user_agent: header("user-agent"),
						signature_agent: header("signature-agent"),
						referer: header("referer"),
						country: header("x-vercel-ip-country"),
						deployment: process.env.VERCEL_ENV ?? "development",
					},
				}),
			});

			if (!response.ok) console.error(`PostHog capture failed: ${response.status}`);
		} catch (error) {
			console.error("PostHog capture failed:", error);
		}
	});
}