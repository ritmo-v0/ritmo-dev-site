import { cn } from "cn";

// Components & UI
import { Fragment } from "react";
import { PreToolbar } from "./toolbar";

// Types & Interfaces
import type { PreTokens } from "./shiki";
export type PreProps = {
	code: string;
	language?: string;
	showLanguage?: boolean;
	showLineNumbers?: boolean;
};

// Constants & Variables
import { DEFAULT_LANGUAGE, isPlainLanguage } from "./shiki";



export function PrePrimitive({
	className,
	code,
	language,
	tokens,
	showLanguage = true,
	showLineNumbers = false,
	...props
}: React.ComponentProps<"figure"> & PreProps & {
	language: string;
	tokens?: PreTokens;
}) {
	const lines = code.split("\n");
	const showFigCaption = showLanguage && !isPlainLanguage(language);

	return (
		<figure
			className={cn(
				"group/code relative bg-card font-mono text-[0.8125rem]/normal rounded-2xl overflow-hidden isolate",
				"outline-transparent outline-offset-2 has-[pre:focus-visible]:outline-2 has-[pre:focus-visible]:outline-primary",
				"after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:z-2",
				"after:inset-ring after:inset-ring-foreground/5 dark:after:inset-ring-foreground/10",
				"[--pre-px:--spacing(4)] [--pre-py:--spacing(3)]",
				className,
			)}
			{...props}
		>
			<figcaption className={cn("font-sans", showFigCaption
				? "flex items-center h-[calc(var(--pre-py)*2+1lh)] px-(--pre-px) border-b text-muted-foreground"
				: "sr-only"
			)}>
				{language}
			</figcaption>
			<PreToolbar
				className={cn(
					"absolute top-0 inset-e-0 h-[calc(var(--pre-py)*2+1lh)] pr-1 z-1",
					!showFigCaption && "bg-card",
				)}
				code={code}
			/>
			<pre
				data-language={language || DEFAULT_LANGUAGE}
				className={cn(
					"px-(--pre-px) py-(--pre-py) font-[inherit] text-[#5C6166] dark:text-[#BFBDB6] outline-none rounded-b-[inherit] overflow-x-auto",
					"scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent",
				)}
				style={showLineNumbers ? { "--line-digits": String(lines.length).length } as React.CSSProperties : undefined}
			>
				<code className={cn("font-[inherit]", showLineNumbers && "[counter-reset:line]")}>
					{lines.map((line, i) => (
						<Fragment key={i}>
							{i > 0 && "\n"}
							<span className={cn("line", showLineNumbers && cn(
								"before:inline-block before:me-6 before:w-[calc(var(--line-digits)*1ch)]",
								"before:text-end before:opacity-50 before:select-none",
								"before:content-[counter(line)] before:[counter-increment:line]",
							))}>
								{tokens?.[i] ? tokens[i].map((token, j) => (
									<span
										key={j}
										className={cn(
											"text-(--shiki-light) dark:text-(--shiki-dark)",
											"font-(--shiki-light-font-weight,inherit) dark:font-(--shiki-dark-font-weight,inherit)",
											"[font-style:var(--shiki-light-font-style,inherit)] dark:[font-style:var(--shiki-dark-font-style,inherit)]",
											"[text-decoration:var(--shiki-light-text-decoration,inherit)] dark:[text-decoration:var(--shiki-dark-text-decoration,inherit)]",
										)}
										style={token.htmlStyle as React.CSSProperties}
									>
										{token.content}
									</span>
								)) : line}
							</span>
						</Fragment>
					))}
				</code>
			</pre>
		</figure>
	);
}