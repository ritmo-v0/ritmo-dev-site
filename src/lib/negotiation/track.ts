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
const CHROMIUM_UA = /Chrome\/|Chromium\//;
const GECKO_UA = /Firefox\//;
const WEBKIT_UA = /AppleWebKit\//;



export function trackArticleRequest(
	request: Request,
	{ articleId, served, trigger }: ArticleRequest
) {
	if (!POSTHOG_HOST || !POSTHOG_TOKEN) return;

	const fetchDest = request.headers.get("sec-fetch-dest");
	if (fetchDest && fetchDest !== "document") return;

	const header = (name: string) => request.headers.get(name) ?? "";
	const timestamp = new Date().toISOString();

	const url = new URL(request.url);
	const userAgent = header("user-agent");
	const accept = header("accept");
	const referrer = header("referer");
	const acceptLanguage = header("accept-language");
	const fetchMode = header("sec-fetch-mode");
	const secChUa = header("sec-ch-ua");
	const ip = header("x-real-ip") || header("x-forwarded-for").split(",")[0].trim();
	const country = header("x-vercel-ip-country");

	const engine = getUserAgentEngine(userAgent);
	const hasChromiumSignals = !!secChUa || accept.includes("signed-exchange");

	after(async () => {
		try {
			const response = await fetch(new URL("/i/v0/e/", POSTHOG_HOST), {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					api_key: POSTHOG_TOKEN,
					event: "article_request",
					distinct_id: await hashDistinctId(ip, url.host, userAgent),
					timestamp,
					properties: {
						$process_person_profile: false,
						$geoip_disable: true,
						$raw_user_agent: userAgent,
						$ip: ip || undefined,
						$current_url: url.href,
						$host: url.host,
						$pathname: url.pathname,
						$referrer: referrer || "$direct",
						$referring_domain: getReferringDomain(referrer),
						$browser_language: acceptLanguage.split(",")[0].split(";")[0].trim() || undefined,
						$geoip_country_code: country || undefined,
						$geoip_subdivision_1_code: header("x-vercel-ip-country-region") || undefined,
						$geoip_city_name: safeDecode(header("x-vercel-ip-city")) || undefined,
						$geoip_continent_code: header("x-vercel-ip-continent") || undefined,
						$geoip_time_zone: header("x-vercel-ip-timezone") || undefined,

						article_id: articleId,
						served,
						trigger,
						deployment: process.env.VERCEL_ENV ?? "development",
						is_test: !!header("x-ritmo-test"),

						method: request.method,
						accept,
						accept_language: acceptLanguage,
						accept_encoding: header("accept-encoding"),
						upgrade_insecure_requests: header("upgrade-insecure-requests"),
						sec_fetch_site: header("sec-fetch-site"),
						sec_fetch_mode: fetchMode,
						sec_fetch_dest: fetchDest ?? "",
						sec_fetch_user: header("sec-fetch-user"),
						sec_purpose: header("sec-purpose") || header("purpose"),
						sec_ch_ua: secChUa,
						sec_ch_ua_mobile: header("sec-ch-ua-mobile"),
						sec_ch_ua_platform: header("sec-ch-ua-platform"),

						ua_engine: engine,
						has_chromium_signals: hasChromiumSignals,
						engine_mismatch: (engine === "webkit" || engine === "gecko") && hasChromiumSignals,
						is_navigation: fetchMode === "navigate" && fetchDest === "document",

						ja4: header("x-vercel-ja4-digest"),
						signature_agent: header("signature-agent"),
						signature_input: header("signature-input"),
						has_signature: !!header("signature"),
						from: header("from"),
						waf_source: header("x-vercel-waf-source"),
						vercel_id: header("x-vercel-id"),

						referer: referrer,
						country,
					},
				}),
			});

			if (!response.ok) console.error(`PostHog capture failed: ${response.status}`);
		} catch (error) {
			console.error("PostHog capture failed:", error);
		}
	});
}

function getUserAgentEngine(userAgent: string) {
	if (!userAgent) return "none";
	if (CHROMIUM_UA.test(userAgent)) return "chromium";
	if (GECKO_UA.test(userAgent)) return "gecko";
	if (WEBKIT_UA.test(userAgent)) return "webkit";
	return "other";
}

function getReferringDomain(referrer: string) {
	if (!referrer) return "$direct";
	try {
		return new URL(referrer).hostname;
	} catch {
		return referrer;
	}
}

function safeDecode(value: string) {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

async function hashDistinctId(...parts: string[]) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(parts.join("|")));
	const hex = Array.from(new Uint8Array(digest).slice(0, 16), (byte) => byte.toString(16).padStart(2, "0")).join("");
	return `http_log_${hex}`;
}