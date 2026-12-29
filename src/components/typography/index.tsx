import { match } from "ts-pattern";
import { cva } from "class-variance-authority";
import { cn } from "cn";

// Components & UI
import NextImage from "next/image";
import { Link as NextLink } from "@/lib/i18n/navigation";
import { Twemoji } from "@/components/twemoji";

// Icons & Images
import {
	IconAlertTriangleFilled,
	IconCircleCheckFilled,
	IconCircleXFilled,
	IconInfoCircleFilled,
	IconQuoteFilled,
	IconSpy,
} from "@tabler/icons-react";

// Types & Interfaces
import type { Icon } from "@tabler/icons-react";
import type { VariantProps } from "class-variance-authority";

// Constants & Variables
export const BLOCK_MARGIN = cn("my-8 first:mt-0 last:mb-0 in-[li]:my-(--li-my)!");



function H1({
	className,
	children,
	...props
}: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn(
				"font-heading font-bold text-foreground text-3xl/tight tracking-tight text-balance",
				"mt-16 first:mt-0 scroll-m-20 [&>strong]:font-bold [&+p]:mt-6!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h1>
	);
}

function H2({
	className,
	children,
	...props
}: React.ComponentProps<"h2">) {
	return (
		<h2
			className={cn(
				"font-heading font-bold text-foreground text-2xl/tight tracking-tight text-balance",
				"mt-16 first:mt-0 scroll-m-20 [&>strong]:font-bold [&+p]:mt-6!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h2>
	);
}

function H3({
	className,
	children,
	...props
}: React.ComponentProps<"h3">) {
	return (
		<h3
			className={cn(
				"font-heading font-semibold text-foreground text-xl/tight tracking-tight text-balance",
				"mt-12 first:mt-0 scroll-m-20 [&>strong]:font-semibold [&+p]:mt-6!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h3>
	);
}

function H4({
	className,
	children,
	...props
}: React.ComponentProps<"h4">) {
	return (
		<h4
			className={cn(
				"font-heading font-semibold text-foreground text-lg/tight tracking-tight text-balance",
				"mt-6 first:mt-0 scroll-m-20 [&>strong]:font-semibold [&+p]:mt-3!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h4>
	);
}

function H5({
	className,
	children,
	...props
}: React.ComponentProps<"h5">) {
	return (
		<h5
			className={cn(
				"font-heading font-medium text-foreground text-base/tight tracking-tight text-balance",
				"mt-6 first:mt-0 scroll-m-20 [&>strong]:font-medium [&+p]:mt-3!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h5>
	);
}

function H6({
	className,
	children,
	...props
}: React.ComponentProps<"h6">) {
	return (
		<h6
			className={cn(
				"font-heading font-medium text-foreground text-base/tight tracking-tight text-balance",
				"mt-6 first:mt-0 scroll-m-20 [&>strong]:font-medium [&+p]:mt-3!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</h6>
	);
}

function P({
	className,
	children,
	...props
}: React.ComponentProps<"p">) {
	return (
		<p
			className={cn(
				"text-pretty leading-loose wrap-break-word not-first:mt-8 [&+p]:mt-6!",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</p>
	);
}

function Muted({
	className,
	children,
	...props
}: React.ComponentProps<"p">) {
	return (
		<p
			className={cn("text-muted-foreground text-sm", className)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</p>
	);
}

function HR({ className, ...props }: React.ComponentProps<"hr">) {
	return (
		<hr
			className={cn("my-12 has-[+:is(h1,h2)]:mt-16 border-t", className)}
			{...props}
		/>
	);
}

function UL({ className, children, ...props }: React.ComponentProps<"ul">) {
	return (
		<ul
			className={cn(
				BLOCK_MARGIN,
				"pl-6 list-disc list-outside marker:text-muted-foreground",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</ul>
	);
}

function OL({ className, children, ...props }: React.ComponentProps<"ol">) {
	return (
		<ol
			className={cn(
				BLOCK_MARGIN,
				"pl-6 list-decimal list-outside marker:text-muted-foreground",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</ol>
	);
}

function LI({
	className,
	children,
	...props
}: React.ComponentProps<"li">) {
	return (
		<li
			className={cn(
				"[--li-my:--spacing(1)] my-(--li-my) first:mt-0 last:mb-0 pl-1 leading-loose",
				"[&.task-list-item]:list-none",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</li>
	);
}

function Code({
	className,
	children,
	...props
}: React.ComponentProps<"code">) {
	return (
		<code
			className={cn(
				"px-1 py-0.5 bg-muted font-mono text-[0.875em] text-foreground rounded-md",
				"ring ring-foreground/5 dark:ring-foreground/10",
				className,
			)}
			{...props}
		>
			<Twemoji>{children}</Twemoji>
		</code>
	);
}

function Blockquote({
	className,
	children,
	...props
}: React.ComponentProps<"blockquote">) {
	return (
		<blockquote
			className={cn(
				"flex flex-col items-center gap-2 my-12 first:mt-0 last:mb-0",
				"font-serif text-center [&_p]:text-balance",
				"[&>svg]:shrink-0 [&>svg]:size-16 [&>svg]:pointer-events-none",
				"[&>svg]:text-muted-foreground/80 [&>svg]:opacity-20",
				className,
			)}
			{...props}
		>
			<IconQuoteFilled className="self-start rotate-180" aria-hidden />
			<div
				data-slot="blockquote-content"
				className="flex-1 min-w-0 px-3"
			>
				<Twemoji>{children}</Twemoji>
			</div>
			<IconQuoteFilled className="self-end" aria-hidden />
		</blockquote>
	);
}

const asideVariants = cva(
	[
		"flex gap-3 my-6 first:mt-0 last:mb-0 pl-1 bg-card text-sm text-card-foreground leading-loose rounded-2xl",
		"ring ring-foreground/5 dark:ring-foreground/10",
		"[--aside-py:--spacing(3)] [--pr:calc(var(--aside-py)+(1lh-1cap)/2)] pr-(--pr) py-(--aside-py)",
		"[&>svg]:shrink-0 [&>svg]:pointer-events-none",
	],
	{
		variants: {
			variant: {
				info: "[--aside-color:var(--card-foreground)]",
				success: "[--aside-color:var(--color-emerald-500)]",
				warning: "[--aside-color:var(--color-amber-500)]",
				danger: "[--aside-color:var(--color-destructive)]",
				spoiler: "[--aside-color:var(--color-muted-foreground)]",
			},
		},
		defaultVariants: {
			variant: "info",
		},
	}
);

function Aside({
	className,
	children,
	variant = "info",
	icon
}: React.ComponentProps<"aside"> & { icon?: Icon } &
	VariantProps<typeof asideVariants>) {
	const isSpoiler = variant === "spoiler";
	const AsideIcon: Icon = icon ?? match(variant)
		.with("info", () => IconInfoCircleFilled)
		.with("success", () => IconCircleCheckFilled)
		.with("warning", () => IconAlertTriangleFilled)
		.with("danger", () => IconCircleXFilled)
		.with("spoiler", () => IconSpy)
		.otherwise(() => IconInfoCircleFilled);

	return (
		<div
			role="note"
			className={cn(asideVariants({ variant, className }))}
		>
			<div
				role="none"
				data-slot="aside-handle"
				className="shrink-0 my-1 w-0.5 bg-(--aside-color)/50 rounded-full"
			/>
			<AsideIcon
				data-slot="aside-icon"
				className={cn(
					"[--icon-size:--spacing(5)] size-(--icon-size) my-[calc((1lh-var(--icon-size))/2)]",
					"-mr-0.5 text-(--aside-color)",
				)}
				aria-hidden
			/>
			<div
				data-slot="aside-content"
				className={cn(
					"flex-1 min-w-0 text-muted-foreground outline-transparent rounded-lg",
					variant === "spoiler" && "transition-[outline-color,filter] ease-out blur-sm will-change-[filter]",
					variant === "spoiler" && "hover:blur-none focus:blur-none focus-within:blur-none",
					variant === "spoiler" && "focus-visible:outline-2 focus-visible:outline-primary"
				)}
				tabIndex={isSpoiler ? 0 : undefined}
			>
				<Twemoji>{children}</Twemoji>
			</div>
		</div>
	);
};

const linkVariants = cva(
	[
		"outline-transparent outline-offset-2 rounded-full transition",
		"focus-visible:outline-2 focus-visible:outline-primary",
		"[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
	],
	{
		variants: {
			variant: {
				default: "outline-offset-4 text-foreground underline underline-offset-2 [text-underline-position:from-font] decoration-foreground/40 hover:decoration-foreground",
				hover: "shrink-0 inline-flex items-center justify-center gap-1.5 w-max text-sm text-muted-foreground hover:text-foreground focus-visible:text-foreground",
				ghost: "rounded-4xl hover:bg-muted dark:hover:bg-muted/50 hover:text-foreground",
				nothing: "rounded-4xl",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
);

function Link({
	children,
	className,
	variant = "default",
	href,
	...props
}: React.ComponentProps<typeof NextLink> & VariantProps<typeof linkVariants>) {
	const s = href.toString();
	const isExternal = /^(https?:)?\/\//i.test(s);

	const label = s.startsWith("#user-content-fn-") ? `[${children}]` : children;

	return (
		<NextLink
			href={href}
			className={cn(linkVariants({ variant }), className)}
			target={isExternal ? "_blank" : undefined}
			rel={isExternal ? "noopener noreferrer" : undefined}
			{...props}
		>
			<Twemoji>{label}</Twemoji>
		</NextLink>
	);
}

function Image({
	className,
	...props
}: React.ComponentProps<typeof NextImage>) {
	return (
		<span className={cn(
			"relative block rounded-4xl select-none pointer-events-none",
			"after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:z-1",
			"after:ring after:ring-foreground/5 dark:after:ring-foreground/10",
			className,
		)}>
			<NextImage className="w-full h-auto rounded-[inherit]" {...props} />
		</span>
	);
}

function IFrame({
	className,
	...props
}: React.ComponentProps<"iframe">) {
	return (
		<iframe
			className={cn("w-full aspect-video rounded-4xl", className)}
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerPolicy="strict-origin-when-cross-origin"
			allowFullScreen
			loading="lazy"
			{...props}
		/>
	);
}

export {
	H1, H2, H3, H4, H5, H6,
	P, Muted, HR, UL, OL, LI,
	Code, Blockquote, Aside,
	Link, Image, IFrame,
};