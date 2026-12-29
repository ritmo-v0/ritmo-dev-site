// Constants & Variables
const isDev = process.env.NODE_ENV === "development";

export const RITMO_DEV_CDN = "https://cdn.ritmo.dev";
const MUX_VIDEO = "https://*.mux.com";

const CSP_DIRECTIVES = {
	"default-src": ["'self'"],
	"script-src": [
		"'self'",
		"'unsafe-inline'",
		isDev && "'unsafe-eval'",
	],
	"connect-src": [
		"'self'",
		RITMO_DEV_CDN,
		MUX_VIDEO,
	],
	"worker-src": ["'self'", "blob:"],
	"style-src": ["'self'", "'unsafe-inline'"],
	"img-src": ["'self'", "blob:", "data:", "https:"],
	"media-src": ["'self'", "blob:", MUX_VIDEO],
	"frame-src": [
		"'self'",
		"https://www.youtube.com",
		"https://www.youtube-nocookie.com",
	],
	"object-src": ["'none'"],
	"base-uri": ["'self'"],
	"form-action": ["'self'"],
	"frame-ancestors": ["'none'"],
	"upgrade-insecure-requests": [],
};

export const CSP_HEADER_VALUE = Object.entries(CSP_DIRECTIVES)
	.map(([directive, sources]) => {
		const values = sources.filter(Boolean);
		return values.length ? `${directive} ${values.join(" ")}` : directive;
	}).join("; ");