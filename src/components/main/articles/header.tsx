import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { isBadgeVariant } from "@/lib/article/utils";

// Components & UI
import { ArticleActions } from "./actions";
import { H1, Image, Link } from "@/components/typography";
import { Badge } from "@/components/ui/badge";

// Icons & Images
import { IconArrowBackUp } from "@tabler/icons-react";

// Types & Interfaces
import type { ArticleMetadata } from "@/lib/article/types";

// Constants & Variables
import { RITMO_DEV_CDN } from "@/lib/csp";
import { ARTICLES_PAGE_PATH } from "@/lib/seo/articles";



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
	const image = metadata.image || `${RITMO_DEV_CDN}/placeholder.webp`;
	const publishedAtDate = new Date(metadata.publishedAt);
	const publishedAt = format.dateTime(
		publishedAtDate,
		locale === "en" ? "short" : "numeric"
	);

	return (
		<header id="header" className="grid gap-4">
			{/* Actions */}
			<div className="flex items-center justify-between gap-4">
				<Link
					href={ARTICLES_PAGE_PATH}
					variant="hover"
					className="-ml-3 h-10 pl-3 pr-4"
				>
					<IconArrowBackUp aria-hidden />
					{t("back")}
				</Link>
				<ArticleActions />
			</div>

			{/* OG Image */}
			<Image
				src={image}
				alt=""
				sizes="(max-width: 47rem) calc(100vw - 2rem), 720px"
				width={720} height={405}
				loading="eager"
				fetchPriority="high"
			/>

			{/* Metadata */}
			<H1 className="m-0 lg:text-4xl/tight">{title}</H1>
			<div
				className="text-muted-foreground *:leading-relaxed"
				data-description
			>
				{description}
			</div>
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
				<time
					className="text-sm text-muted-foreground"
					dateTime={publishedAtDate.toISOString()}
				>
					{publishedAt}
				</time>
			</div>
		</header>
	);
}