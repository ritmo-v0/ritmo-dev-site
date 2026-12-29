import styles from "./list.module.css";
import { getTranslations } from "next-intl/server";
import { cn } from "cn";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { H2, Image, Muted } from "@/components/typography";

// Types & Interfaces
import type { Tool } from "@/lib/tools/types";

// Constants & Variables
import { TOOLS } from "@/lib/tools";
import { getToolImagePath, getToolPath } from "@/lib/seo/tools";



export function ToolList() {
	return (
		<ul className="grid @2xl:grid-cols-2 @6xl:grid-cols-3 gap-x-4 gap-y-6">
			{Object
				.values(TOOLS)
				.filter(tool => tool !== null)
				.map((tool, index) => (
					<ToolCard
						key={tool.id}
						tool={tool}
						index={index}
					/>
				))}
		</ul>
	);
}

async function ToolCard({ tool, index }: {
	tool: Tool;
	index: number;
}) {
	const t = await getTranslations("tools");
	const title = t(`${tool.id}.title`);
	const description = t(`${tool.id}.description`);
	const url = getToolPath(tool.id);
	const imageUrl = getToolImagePath(tool.id);

	return (
		<li
			id={tool.id}
			className={cn(
				"relative flex flex-col size-full bg-card rounded-4xl transition-colors",
				"[--item-p:--spacing(2)] p-(--item-p)",
				"hover:bg-muted dark:hover:bg-card/50 hover:text-foreground",
				styles.item,
			)}
			style={{ "--index": index } as React.CSSProperties}
		>
			<Image
				src={imageUrl}
				alt=""
				className="rounded-[calc(2.6*var(--radius)-var(--item-p))]"
				sizes="(max-width: 44rem) calc(100vw - 3rem), (max-width: 74rem) calc(50vw - 2.5rem), (max-width: 89.5rem) calc((100vw - 7rem) / 3), 440px"
				width={720} height={405}
				loading="eager"
				fetchPriority={index === 0 ? "high" : undefined}
			/>
			<div className="flex flex-col gap-2 h-full p-4">
				<H2 className="m-0 font-medium text-lg/tight [&+p]:mt-0!">
					<NextLink
						href={url}
						className={cn(
							"after:absolute after:inset-0 after:rounded-4xl",
							"outline-none after:outline-transparent after:outline-offset-2",
							"focus-visible:after:outline-2 focus-visible:after:outline-primary",
						)}
					>
						{title}
					</NextLink>
				</H2>
				<Muted className="text-sm/normal text-pretty">
					{description}
				</Muted>
			</div>
		</li>
	);
}