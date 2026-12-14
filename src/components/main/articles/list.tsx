import styles from "./list.module.css";
import { cn } from "cn";
import { isBadgeVariant } from "@/lib/article/utils";
import { getArticlePath } from "@/lib/seo/articles";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { HighlightList } from "@/components/common/highlight-list";
import { H2 } from "@/components/typography";
import { Badge } from "@/components/ui/badge";

// Types & Interfaces
import type { NoteOverview } from "@/lib/article/types";

// Constants & Variables
import { TIME_ZONE } from "@/lib/i18n/constants";



export function ArticleList({ articles }: { articles: NoteOverview[] }) {
	return (
		<HighlightList>
			<ul className="grid">
				{articles.map((article, index) => (
					<ArticleLink key={article.shortId} article={article} index={index} />
				))}
			</ul>
		</HighlightList>
	);
}

function ArticleLink({ article, index }: { article: NoteOverview, index: number }) {
	const tag = article.tags[0];
	const variant = isBadgeVariant(tag) ? tag : "outline";
	const publishedAtDate = new Date(article.publishedAt);
	const publishedAt = publishedAtDate.toLocaleString("en-US", {
		month: "short",
		year: "numeric",
		timeZone: TIME_ZONE,
	}).replace(" ", ". ");

	return (
		<li
			className={styles.item}
			style={{ "--index": index } as React.CSSProperties}
		>
			<article
				data-highlight
				className="relative flex max-sm:flex-col sm:items-center justify-between gap-2 p-5 rounded-2xl"
			>
				<H2 className="font-medium text-base/tight">
					<NextLink
						href={getArticlePath(article.shortId)}
						className={cn(
							"after:absolute after:inset-0 after:rounded-2xl",
							"outline-none after:outline-transparent after:outline-offset-2",
							"focus-visible:after:outline-2 focus-visible:after:outline-primary",
						)}
						prefetch={false}
					>
						{article.title}
					</NextLink>
				</H2>
				<div className="grow w-max flex max-sm:flex-row-reverse items-center gap-2">
					{tag && <Badge variant={variant}>{tag}</Badge>}
					<div className="grow max-sm:hidden h-px mx-2 bg-border" aria-hidden />
					<time
						dateTime={publishedAtDate.toISOString()}
						className="w-max text-muted-foreground text-sm tabular-nums"
					>
						{publishedAt}
					</time>
				</div>
			</article>
		</li>
	);
}