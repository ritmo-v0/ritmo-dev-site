import { cn } from "cn";

// Components & UI
import { Markdown as MarkdownPrimitive } from "@ritmo-v0/markdown";
import { Pre } from "../pre";

// Types & Interfaces
import type { Components } from "@ritmo-v0/markdown";

// Constants & Variables
import { MARKDOWN_COMPONENTS } from "./components";
import { BLOCK_MARGIN } from "..";
import { toPreProps } from "../pre/utils";

const MARKDOWN_CLIENT_COMPONENTS: Components = {
	...MARKDOWN_COMPONENTS,
	pre: (props) => {
		const preProps = toPreProps(props);
		return preProps && <Pre {...preProps} className={cn(BLOCK_MARGIN, preProps.className)} />;
	},
};



export function Markdown({
	components,
	...props
}: React.ComponentProps<typeof MarkdownPrimitive>) {
	return (
		<MarkdownPrimitive
			components={components
				? { ...MARKDOWN_CLIENT_COMPONENTS, ...components }
				: MARKDOWN_CLIENT_COMPONENTS}
			{...props}
		/>
	);
}