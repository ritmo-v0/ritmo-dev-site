"use client";
import { useMemo } from "react";
import { useShiki } from "./use-shiki";

// Components & UI
import { PrePrimitive } from "./primitive";

// Types & Interfaces
import type { PreProps } from "./primitive";

// Constants & Variables
import {
	DEFAULT_LANGUAGE,
	normalizeCode,
	normalizeLanguage,
	tokenize,
} from "./shiki";



export function Pre({
	code: rawCode,
	language = DEFAULT_LANGUAGE,
	...props
}: React.ComponentProps<"figure"> & PreProps) {
	const lang = normalizeLanguage(language);
	const code = normalizeCode(rawCode);

	const shiki = useShiki(lang);
	const tokens = useMemo(() =>
		shiki ? tokenize(shiki, code, lang) : undefined,
		[shiki, code, lang]
	);

	return <PrePrimitive code={code} language={lang} tokens={tokens} {...props} />;
}