import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { isBadgeVariant } from "@/lib/article/utils";
import { cn } from "cn";

// Components & UI
import Image from "next/image";
import { ArticleActions } from "./actions";
import { Badge } from "@/components/ui/badge";
import { H1, Link, Muted } from "@/components/typography";

// Icons & Images
import { IconArrowBackUp } from "@tabler/icons-react";

// Types & Interfaces
import type { ArticleMetadata } from "@/lib/article/types";



export async function ArticleHeader({ metadata, description }: {
	metadata: ArticleMetadata;
	description: React.ReactNode;
}) {
	const [locale, format, t] = await Promise.all([
		getLocale(),
		getFormatter(),
		getTranslations("articles"),
	]);

	const { tags, title } = metadata;
	const image = metadata.image || "https://img.ritmo.dev/placeholder.webp";
	const publishedAt = format.dateTime(
		new Date(metadata.publishedAt),
		locale === "en" ? "short" : "numeric"
	);

	return (
		<header id="header" className="grid gap-6">
			{/* Actions */}
			<div className="flex items-center justify-between gap-4">
				<Link
					href="/articles"
					className="-ml-2.5 h-full pl-2.5 pr-3"
					variant="hover"
				>
					<IconArrowBackUp />
					{t("back")}
				</Link>
				<ArticleActions />
			</div>

			{/* OG Image */}
			<Image
				src={image}
				alt={title}
				className={cn(
					"aspect-video rounded-2xl shadow-lg object-cover",
					"select-none pointer-events-none",
				)}
				sizes="(max-width: 64rem) 100vw, 720px"
				width={720}
				height={405}
				loading="eager"
				fetchPriority="high"
			/>

			{/* Metadata */}
			<div className="flex items-center gap-4">
				<div className="flex gap-2">
					{tags.map(tag => (
						<Badge
							key={tag}
							variant={isBadgeVariant(tag) ? tag : "outline"}
						>
							{tag}
						</Badge>
					))}
				</div>
				<Muted className="text-xs">{publishedAt}</Muted>
			</div>
			<div className="grid gap-3">
				<H1 className="lg:text-4xl text-balance">{title}</H1>
				<div className="text-muted-foreground" data-description>
					{description}
				</div>
			</div>
		</header>
	);
}