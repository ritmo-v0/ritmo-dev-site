import { getBaseUrl } from "@/lib/utils";

// Icons & Images
import {
	BehanceLogoIcon,
	GithubLogoIcon,
	PencilLineIcon,
	ThreadsLogoIcon,
	YoutubeLogoIcon,
} from "@phosphor-icons/react/ssr";

// Types & Interfaces
import type { Person, WebSite } from "schema-dts";

// Constants & Variables
import { LOCALES } from "@/lib/i18n/constants";
const ORIGIN = getBaseUrl().origin;

export const PAGE_TITLE_SUFFIX = "Ritmo 里莫" as const;

export const SOCIAL_LINKS = [
	{ label: "GitHub", icon: GithubLogoIcon, url: "https://github.com/ritmo-v0" },
	{ label: "YouTube", icon: YoutubeLogoIcon, url: "https://www.youtube.com/@ritmo_v0" },
	{ label: "Threads", icon: ThreadsLogoIcon, url: "https://www.threads.com/@ritmo_v0" },
	{ label: "HackMD", icon: PencilLineIcon, url: "https://hackmd.io/@Ritmo" },
	{ label: "Behance", icon: BehanceLogoIcon, url: "https://www.behance.net/ritmo_v0" },
];

export const PERSON_ID = `${ORIGIN}/#person` as const;
export const PERSON_JSON_LD: Person = {
	"@type": "Person",
	"@id": PERSON_ID,
	name: "Ritmo",
	alternateName: ["ritmo_v0", "里莫"],
	url: ORIGIN,
	memberOf: { "@id": "https://outegral.com/#organization" },
	sameAs: SOCIAL_LINKS.map(link => link.url),
	knowsAbout: [
		"web development", "graphic design", "motion graphics", "rhythm games",
		"網頁開發", "平面設計", "動態圖形設計", "節奏遊戲",
		"ウェブ開発", "グラフィックデザイン", "モーショングラフィックス", "リズムゲーム",
	],
};

export const WEBSITE_ID = `${ORIGIN}/#website` as const;
export const WEBSITE_JSON_LD: WebSite = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: PAGE_TITLE_SUFFIX,
	url: ORIGIN,
	inLanguage: [...LOCALES],
	author: { "@id": PERSON_ID },
	publisher: { "@id": PERSON_ID },
};