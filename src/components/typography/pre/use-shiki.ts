import { useEffect, useState } from "react";
import { loadShiki } from "./shiki";

// Types & Interfaces
import type { Shiki } from "./shiki";



export function useShiki(language: string) {
	const [shiki, setShiki] = useState<Shiki | null>(null);

	useEffect(() => {
		let cancelled = false;

		loadShiki(language)
			.then(loaded => {
				if (!cancelled && loaded) setShiki(loaded);
			})
			.catch(error => console.error("ERR::SHIKI:", language, error));

		return () => {
			cancelled = true;
		};
	}, [language]);

	return shiki?.highlighter.getLoadedLanguages().includes(language) ? shiki : null;
}