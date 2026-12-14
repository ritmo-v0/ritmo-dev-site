"use client";
import { useTranslations } from "next-intl";
import { useCopy } from "@/hooks/use-copy";
import { cn } from "cn";

// Components & UI
import { AnimatePresence } from "motion/react";
import { AnimatedIcon } from "@/components/common/animated-icon";
import { Button } from "@/components/ui/button";

// Icons & Images
import { IconCheck, IconClipboard } from "@tabler/icons-react";



export function PreToolbar({
	className,
	code,
	...props
}: React.ComponentProps<"div"> & { code: string }) {
	const { copied, copy } = useCopy();
	const t = useTranslations("components.pre");

	return (
		<div className={cn("flex items-center", className)} {...props}>
			<span role="status" className="sr-only">
				{copied ? t("copied") : ""}
			</span>
			<Button
				data-copied={copied || undefined}
				variant="ghost"
				size="icon-sm"
				className="bg-transparent! text-muted-foreground data-copied:text-foreground"
				aria-label={t("copy")}
				onClick={() => copy(code)}
			>
				<AnimatePresence mode="popLayout" initial={false}>
					<AnimatedIcon key={String(copied)}>
						{copied ? <IconCheck /> : <IconClipboard className="-translate-y-px" />}
					</AnimatedIcon>
				</AnimatePresence>
			</Button>
		</div>
	);
}