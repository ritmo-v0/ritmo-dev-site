import { cn } from "cn";

// Components & UI
import {
	H1, H2, H3, H4, H5, H6,
	UL, OL, LI, P, HR,
	Code, Blockquote, Aside,
	Link, Image as ImageBase, IFrame,
} from "..";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

// Types & Interfaces
import type { Route } from "next";
import type { Components } from "@ritmo-v0/markdown";

// Constants & Variables
import { BLOCK_MARGIN } from "..";

export const MARKDOWN_COMPONENTS: Components = {
	h1: H1,
	h2: (props) => <H2 className="mb-4 pb-2 border-b" {...props} />,
	h3: H3,
	h4: H4,
	h5: H5,
	h6: H6,
	p: P,
	hr: HR,
	ul: UL,
	ol: OL,
	li: LI,
	code: Code,
	blockquote: Blockquote,
	aside: Aside,
	a: ({ href, ...props }) => <Link href={href as Route || "#"} {...props} />,
	figure: (props) => <figure className={BLOCK_MARGIN} {...props} />,
	figcaption: (props) => <figcaption className="text-sm/normal text-muted-foreground text-center" {...props} />,
	iframe: (props) => <IFrame className={BLOCK_MARGIN} {...props} />,
	img: Image,
	section: ({ className, ...props }) => (
		<section
			className={cn(
				"data-footnotes:mt-16 data-footnotes:pt-8 data-footnotes:border-t data-footnotes:[&>h2]:sr-only",
				className,
			)}
			{...props}
		/>
	),
	strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
	table: (props) => <Table className={BLOCK_MARGIN} {...props} />,
	thead: TableHeader,
	tbody: TableBody,
	tr: TableRow,
	th: TableHead,
	td: TableCell,
	input: (props) => <input className="in-[li]:-ml-4.5" {...props} />,
};



function Image({
	src,
	alt,
	width,
	height,
	...props
}: React.ComponentProps<"img">) {
	if (typeof src !== "string") return null;

	const w = Number(width);
	const h = Number(height);
	const size = w > 0 && h > 0 ? { width: w, height: h } : { width: 0, height: 0 };

	return (
		<ImageBase
			src={src}
			alt={alt || ""}
			className={cn(BLOCK_MARGIN, "in-[figure]:mb-4")}
			sizes="(max-width: 47rem) calc(100vw - 2rem), 720px"
			{...size}
			{...props}
		/>
	);
}