// Types & Interfaces
import type { HighlighterCore, LanguageRegistration, ThemedToken } from "@shikijs/core";
export type PreTokens = ThemedToken[][];
export type Shiki = {
	highlighter: HighlighterCore;
	themes: Record<keyof typeof SHIKI_THEMES, string>;
};

// Constants & Variables
export const DEFAULT_LANGUAGE = "plaintext" as const;
const PLAIN_LANGUAGES = new Set<string>([DEFAULT_LANGUAGE, "plain", "text", "txt", ""]);
const LANGUAGES: Record<string, () => Promise<{ default: LanguageRegistration[] }>> = {
	bash: () => import("@shikijs/langs-precompiled/bash"),
	css: () => import("@shikijs/langs-precompiled/css"),
	html: () => import("@shikijs/langs-precompiled/html"),
	javascript: () => import("@shikijs/langs-precompiled/javascript"),
	js: () => import("@shikijs/langs-precompiled/js"),
	json: () => import("@shikijs/langs-precompiled/json"),
	jsonc: () => import("@shikijs/langs-precompiled/jsonc"),
	jsx: () => import("@shikijs/langs-precompiled/jsx"),
	markdown: () => import("@shikijs/langs-precompiled/markdown"),
	md: () => import("@shikijs/langs-precompiled/md"),
	py: () => import("@shikijs/langs-precompiled/py"),
	python: () => import("@shikijs/langs-precompiled/python"),
	sh: () => import("@shikijs/langs-precompiled/sh"),
	shell: () => import("@shikijs/langs-precompiled/shell"),
	ts: () => import("@shikijs/langs-precompiled/ts"),
	tsx: () => import("@shikijs/langs-precompiled/tsx"),
	typescript: () => import("@shikijs/langs-precompiled/typescript"),
};
const SHIKI_THEMES = {
	light: () => import("@shikijs/themes/ayu-light"),
	dark: () => import("@shikijs/themes/ayu-dark"),
};

let shikiPromise: Promise<Shiki> | null = null;



export function normalizeLanguage(language: string) {
	return language.trim().toLowerCase();
}

export function normalizeCode(code: string) {
	return code.replace(/\r\n?/g, "\n");
}

export function isPlainLanguage(language: string) {
	return PLAIN_LANGUAGES.has(language);
}

export function tokenize(shiki: Shiki, code: string, language: string): PreTokens {
	return shiki.highlighter.codeToTokens(code, {
		lang: language,
		themes: shiki.themes,
		defaultColor: false,
	}).tokens;
}

export async function loadShiki(language: string): Promise<Shiki | null> {
	const languageLoader = Object.hasOwn(LANGUAGES, language) ? LANGUAGES[language] : undefined;
	if (!languageLoader) return null;

	const [shiki, { default: grammars }] = await Promise.all([getShiki(), languageLoader()]);
	await shiki.highlighter.loadLanguage(grammars);
	return shiki;
}

function getShiki() {
	shikiPromise ??= Promise.all([
		import("@shikijs/core"),
		import("@shikijs/engine-javascript/raw"),
		SHIKI_THEMES.light(),
		SHIKI_THEMES.dark(),
	]).then(async ([
		{ createHighlighterCore },
		{ createJavaScriptRawEngine },
		{ default: light },
		{ default: dark },
	]) => ({
		highlighter: await createHighlighterCore({
			engine: createJavaScriptRawEngine(),
			themes: [light, dark],
			langs: [],
		}),
		themes: { light: light.name as string, dark: dark.name as string },
	})).catch(error => {
		shikiPromise = null;
		throw error;
	});

	return shikiPromise;
}