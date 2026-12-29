import { cn } from "cn";

// Components & UI
import { MarkdownAsync as MarkdownAsyncPrimitive } from "@ritmo-v0/markdown/server";
import { PreAsync } from "../pre/async";

// Types & Interfaces
import type { Components } from "@ritmo-v0/markdown";

// Constants & Variables
import { MARKDOWN_COMPONENTS } from "./components";
import { BLOCK_MARGIN } from "..";
import { toPreProps } from "../pre/utils";

const MARKDOWN_ASYNC_COMPONENTS: Components = {
	...MARKDOWN_COMPONENTS,
	pre: (props) => {
		const preProps = toPreProps(props);
		return preProps && <PreAsync {...preProps} className={cn(BLOCK_MARGIN, preProps.className)} />;
	},
};



export function MarkdownAsync({
	components,
	...props
}: React.ComponentProps<typeof MarkdownAsyncPrimitive>) {
	return (
		<MarkdownAsyncPrimitive
			components={components
				? { ...MARKDOWN_ASYNC_COMPONENTS, ...components }
				: MARKDOWN_ASYNC_COMPONENTS}
			{...props}
		/>
	);
}