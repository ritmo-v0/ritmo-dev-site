"use client";
import { isBadgeVariant } from "@/lib/article/utils";

// Components & UI
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/typography";

// Types & Interfaces
import type { NoteOverview } from "@/lib/article/types";

// Constants & Variables
import { TIME_ZONE } from "@/lib/i18n/constants";
import {
	TRANSITION_200_25,
	getContainerVariants,
	getChildVariants,
} from "@/lib/transitions";
const CONTAINER_VARIANTS = getContainerVariants(0.04);
const CHILDREN_VARIANTS = getChildVariants(
	{ opacity: 0, x: -40 },
	{ opacity: 1, x: 0, transition: TRANSITION_200_25 }
);



export function ArticleList({ articles }: { articles: NoteOverview[] }) {
	return (
		<motion.ul
			className="grid"
			variants={CONTAINER_VARIANTS}
			initial="hidden"
			animate="visible"
		>
			{articles.map(article => (
				<motion.li
					key={article.shortId}
					variants={CHILDREN_VARIANTS}
				>
					<ArticleLink article={article} />
				</motion.li>
			))}
		</motion.ul>
	);
}

function ArticleLink({ article }: { article: NoteOverview }) {
	const tag = article.tags[0];
	const variant = isBadgeVariant(tag) ? tag : "outline";
	const publishedAtDate = new Date(article.publishedAt);
	const publishedAt = publishedAtDate.toLocaleString("en-US", {
		month: "short",
		year: "numeric",
		timeZone: TIME_ZONE,
	}).replace(" ", ". ");

	return (
		<Link
			variant="ghost"
			href={`/articles/${article.shortId}`}
			className="flex max-sm:flex-col sm:items-center justify-between gap-2 p-5 transition-none"
			prefetch={false}
		>
			<h2 className="font-heading font-medium text-base/tight tracking-tight text-balance">
				{article.title}
			</h2>
			<div className="grow w-max flex max-sm:flex-row-reverse items-center gap-2">
				{tag && <Badge variant={variant}>{tag}</Badge>}
				<div className="grow max-sm:hidden h-px mx-2 bg-border" />
				<time
					dateTime={publishedAtDate.toISOString()}
					className="w-max text-muted-foreground text-sm tabular-nums"
				>
					{publishedAt}
				</time>
			</div>
		</Link>
	);
}