import { cn } from "cn";

// Components & UI
import { MarkdownAsync } from "@/components/typography/markdown/async";

// Types & Interfaces
import type { Locale } from "next-intl";
import type { LyricLine } from "@/lib/7sref/types";
type LyricsSectionProps = React.ComponentProps<"section"> & {
	lyrics: LyricLine[];
	locale: Locale;
};



export function LyricsSection({
	className,
	lyrics,
	locale,
	...props
}: LyricsSectionProps) {
	return (
		<section className={cn(className)} {...props}>
			<MarkdownAsync>
				{lyrics
					.map(line => line.content[locale] || line.content.ja)
					.join("\n\n")}
			</MarkdownAsync>
		</section>
	);
}