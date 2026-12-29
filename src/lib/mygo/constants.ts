// Types & Interfaces
import type { Bookmark } from "./types";

// Constants & Variables
import { RITMO_DEV_CDN } from "@/lib/csp";
const THESVG_URL = "https://cdn.jsdelivr.net/npm/@thesvg/static@latest/dist/svg";

export const BOOKMARKS: Bookmark[] = [
	{
		id: "facebook",
		label: "Facebook",
		href: "https://www.facebook.com",
		image: `${THESVG_URL}/facebook/default.svg`,
	},
	{
		id: "instagram",
		label: "Instagram",
		href: "https://www.instagram.com",
		image: `${THESVG_URL}/instagram/default.svg`,
	},
	{
		id: "threads",
		label: "Threads",
		href: "https://www.threads.com",
		image: `${THESVG_URL}/threads/default.svg`,
	},
	{
		id: "twitter",
		label: "Twitter",
		href: "https://x.com",
		image: `${THESVG_URL}/twitter/default.svg`,
	},
	{
		id: "youtube",
		label: "YouTube",
		href: "https://www.youtube.com",
		image: `${THESVG_URL}/youtube/default.svg`,
	},
	{
		id: "github",
		label: "GitHub",
		href: "https://github.com",
		image: `${THESVG_URL}/github/dark.svg`,
	},
	{
		id: "vercel",
		label: "Vercel",
		href: "https://vercel.com",
		image: `${THESVG_URL}/vercel/default.svg`,
	},
	{
		id: "neon",
		label: "Neon",
		href: "https://console.neon.tech",
		image: `${THESVG_URL}/neon/default.svg`,
	},
	{
		id: "google-search-console",
		label: "Google Search Console",
		href: "https://search.google.com/search-console",
		image: `${THESVG_URL}/google-search-console/default.svg`,
	},
	{
		id: "hackmd",
		label: "HackMD",
		href: "https://hackmd.io",
		image: `${THESVG_URL}/hackmd/default.svg`,
	},
	{
		id: "claude",
		label: "Claude",
		href: "https://claude.ai",
		image: `${THESVG_URL}/claude/default.svg`,
	},
	{
		id: "pixiv",
		label: "PIXIV",
		href: "https://www.pixiv.net",
		image: `${THESVG_URL}/pixiv/default.svg`,
	},
	{
		id: "ani-gamer",
		label: "巴哈姆特動畫瘋",
		href: "https://ani.gamer.com.tw",
		image: `${RITMO_DEV_CDN}/mygo/icon-ani-gamer.webp`,
	},
];