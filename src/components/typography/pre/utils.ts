import { isValidElement } from "react";

// Types & Interfaces
import type { PreProps } from "./primitive";
export type MarkdownPreProps = React.ComponentProps<"pre"> & { language?: string };

// Constants & Variables
import { DEFAULT_LANGUAGE } from "./shiki";



export function toPreProps({
	children,
	language = DEFAULT_LANGUAGE,
	...props
}: MarkdownPreProps): (React.ComponentProps<"figure"> & PreProps) | null {
	if (!isValidElement<React.ComponentProps<"code">>(children)) return null;

	const rawCode = children.props.children;
	const code = (typeof rawCode === "string"
		? rawCode
		: String(rawCode ?? "")).trimEnd();

	return {
		...props as React.ComponentProps<"figure">,
		code,
		language,
		"data-language": language,
	} as React.ComponentProps<"figure"> & PreProps;
}