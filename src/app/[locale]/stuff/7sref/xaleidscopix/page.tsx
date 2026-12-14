import { cn } from "cn";

// Components & UI
import { MarkdownAsync } from "@/components/typography/markdown/async";
import { H2 } from "@/components/typography";

// Constants & Variables
import {
	XALEIDSCOPIX_MARKDOWN,
	XALEIDSCOPIX_TITLE,
} from "@/lib/7sref/xaleidscopix";



export default function XaleidscopiXPage() {
	return (
		<main>
			<article>
				<header className="sr-only">
					<h1>{XALEIDSCOPIX_TITLE}</h1>
				</header>
				<div className={cn(
					"font-sans [&>p:not(:last-of-type)]:italic",
					"[&>p:last-of-type]:text-center [&>p:last-of-type]:text-balance",
				)}>
					<MarkdownAsync components={{ h2: H2 }}>
						{XALEIDSCOPIX_MARKDOWN}
					</MarkdownAsync>
				</div>
			</article>
		</main>
	);
}