// Components & UI
import { PrePrimitive } from "./primitive";

// Types & Interfaces
import type { PreProps } from "./primitive";

// Constants & Variables
import {
	DEFAULT_LANGUAGE,
	loadShiki,
	normalizeCode,
	normalizeLanguage,
	tokenize,
} from "./shiki";



export async function PreAsync({
	code: rawCode,
	language = DEFAULT_LANGUAGE,
	...props
}: React.ComponentProps<"figure"> & PreProps) {
	const code = normalizeCode(rawCode);
	const lang = normalizeLanguage(language);
	const tokens = await highlight(code, lang);

	return <PrePrimitive code={code} language={lang} tokens={tokens} {...props} />;
}

async function highlight(code: string, language: string) {
	try {
		const shiki = await loadShiki(language);
		return shiki ? tokenize(shiki, code, language) : undefined;
	} catch (error) {
		console.error("ERR::SHIKI:", language, error);
		return undefined;
	}
}