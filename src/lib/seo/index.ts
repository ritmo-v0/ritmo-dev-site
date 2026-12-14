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
import { RITMO_DEV_CDN } from "@/lib/csp";
import { LOCALES } from "@/lib/i18n/constants";
const ORIGIN = getBaseUrl().origin;

export const SOCIAL_LINKS = [
	{ label: "GitHub", icon: GithubLogoIcon, url: "https://github.com/ritmo-v0" },
	{ label: "YouTube", icon: YoutubeLogoIcon, url: "https://www.youtube.com/@ritmo_v0" },
	{ label: "Threads", icon: ThreadsLogoIcon, url: "https://www.threads.com/@ritmo_v0" },
	{ label: "HackMD", icon: PencilLineIcon, url: "https://hackmd.io/@Ritmo" },
	{ label: "Behance", icon: BehanceLogoIcon, url: "https://www.behance.net/ritmo_v0" },
];

export const PERSON_ID = `${ORIGIN}/#person` as const;
export const PERSON_NAME = "Ritmo" as const;
export const PERSON_NAME_ZH = "里莫" as const;
export const PERSON_HANDLE = "ritmo_v0" as const;
export const PERSON_HANDLE_DISPLAY = "RitmoV0" as const;
export const PERSON_DESCRIPTION = "<PersonalWebsite />" as const;  // TODO
export const PERSON_JSON_LD: Person = {
	"@type": "Person",
	"@id": PERSON_ID,
	name: PERSON_NAME,
	alternateName: [PERSON_NAME_ZH, PERSON_HANDLE, PERSON_HANDLE_DISPLAY],
	description: PERSON_DESCRIPTION,
	url: ORIGIN,
	image: {
		"@type": "ImageObject",
		url: `${RITMO_DEV_CDN}/avatar.webp`,
		width: "1000",
		height: "1000",
	},
	sameAs: [
		...SOCIAL_LINKS.map(link => link.url),
		"https://x.com/ritmo_v0",
		"https://outegral.com/#person-ritmo",
	],
	memberOf: { "@id": "https://outegral.com/#organization" },
	knowsAbout: [
		"web development", "graphic design", "motion graphics", "rhythm games",
		"網頁開發", "平面設計", "動態圖形設計", "節奏遊戲",
		"ウェブ開発", "グラフィックデザイン", "モーショングラフィックス", "リズムゲーム",
	],
};

export const WEBSITE_ID = `${ORIGIN}/#website` as const;
export const WEBSITE_NAME = `${PERSON_NAME} ${PERSON_NAME_ZH}` as const;
export const WEBSITE_DESCRIPTION = PERSON_DESCRIPTION;
export const WEBSITE_JSON_LD: WebSite = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: WEBSITE_NAME,
	description: WEBSITE_DESCRIPTION,
	url: ORIGIN,
	inLanguage: [...LOCALES],
	author: { "@id": PERSON_ID },
	publisher: { "@id": PERSON_ID },
};