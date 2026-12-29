"use client";
import { useTranslations } from "next-intl";
import { useCopy } from "@/hooks/use-copy";

// Components & UI
import { AnimatePresence } from "motion/react";
import { AnimatedIcon } from "@/components/common/animated-icon";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// Icons & Images
import { IconCheck, IconLink, IconShare2 } from "@tabler/icons-react";



export function ArticleActions() {
	const { copy, copied } = useCopy();
	const t = useTranslations("articles");

	async function handleShare() {
		const url = location.href;

		try {
			if (navigator.share) {
				await navigator.share({
					title: document.title,
					url,
				});
			} else await copy(url);
		} catch { }
	}

	return (
		<div className="flex items-center text-muted-foreground">
			<span role="status" className="sr-only">
				{copied ? t("link_copied") : ""}
			</span>
			<Tooltip>
				<TooltipTrigger render={
					<Button
						data-copied={copied || undefined}
						variant="ghost"
						size="icon-lg"
						onClick={async () => await copy(location.href)}
						aria-label={t("copy_link")}
					/>
				}>
					<AnimatePresence mode="popLayout" initial={false}>
						<AnimatedIcon key={String(copied)}>
							{copied
								? <IconCheck aria-hidden />
								: <IconLink aria-hidden />}
						</AnimatedIcon>
					</AnimatePresence>
				</TooltipTrigger>
				<TooltipContent>
					{copied ? t("copied") : t("copy_link")}
				</TooltipContent>
			</Tooltip>
			<Tooltip>
				<TooltipTrigger render={
					<Button
						variant="ghost"
						size="icon-lg"
						onClick={handleShare}
						aria-label={t("share")}
					/>
				}>
					<IconShare2 aria-hidden />
				</TooltipTrigger>
				<TooltipContent>
					{t("share")}
				</TooltipContent>
			</Tooltip>
		</div>
	);
}