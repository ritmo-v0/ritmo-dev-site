"use client";
import { useState } from "react";
import { cn } from "cn";

// Components & UI
import { P } from "@/components/typography";
import { Button } from "@/components/ui/button";

// Types & Interfaces
import type { Locale } from "next-intl";
import type { LyricLine } from "@/lib/7sref/types";
type SerifuListProps = React.ComponentProps<"section"> & {
	lines: LyricLine[];
	locale: Locale;
};

// Constants & Variables
const MAX_ROLE_LENGTH = 5;



export function SerifuSection({ lines, locale, className, ...props }: SerifuListProps) {
	return (
		<section className={cn("flex flex-col gap-4", className)} {...props}>
			{lines.map(line => (
				<Serifu
					key={line.content.ja}
					line={line}
					locale={locale}
				/>
			))}
		</section>
	);
}

function Serifu({ line, locale }: { line: LyricLine, locale: Locale }) {
	const [showRole, setShowRole] = useState(false);
	const role = line?.role || "";
	const isRoleSpoiler = !!line?.isRoleSpoiler;

	const isRoleLong = role.length >= MAX_ROLE_LENGTH;
	const PAD_LENGTH = !isRoleLong ? (MAX_ROLE_LENGTH + 1) - role.length : 0;

	return (
		<div className={cn("flex leading-loose", isRoleLong && "flex-col")}>
			{role && (
				<span className="shrink-0">
					{isRoleSpoiler ? (
						<Button
							title="Show spoiler"
							variant="nothing"
							className={cn(
								"relative h-auto p-0 text-base/tight rounded-none scale-100!",
								"before:absolute before:inset-0 before:bg-foreground",
								"before:transition-opacity before:ease-out before:duration-2000",
								showRole && "before:opacity-0 cursor-default",
							)}
							onClick={() => { if (!showRole) setShowRole(true) }}
						>
							{role}
						</Button>
					) : role}
					{PAD_LENGTH > 0 && <span>{"　".repeat(PAD_LENGTH)}</span>}
				</span>
			)}
			<div className="flex">
				{isRoleLong && "　".repeat(MAX_ROLE_LENGTH + 1)}
				<P className={cn("mt-0! whitespace-pre-wrap")}>
					{line.content[locale] || line.content.ja}
				</P>
			</div>
		</div>
	);
}