import { match } from "ts-pattern";
import { cva } from "class-variance-authority";
import { cn } from "cn";

// Components & UI
import { Twemoji } from "@/components/twemoji";
import { buttonVariants } from "@/components/ui/button";
import { Link as NextLink } from "@/lib/i18n/navigation";

// Icons & Images
import {
	IconAlertTriangleFilled,
	IconCircleCheckFilled,
	IconCircleXFilled,
	IconInfoCircleFilled,
	IconSpy,
} from "@tabler/icons-react";

// Types & Interfaces
import type { Icon } from "@tabler/icons-react";
import type { VariantProps } from "class-variance-authority";



function Section({
	className,
	...props
}: React.ComponentProps<"section">) {
	return (
		<section
			className={cn(
				"py-6",
				"has-[>:first-child:is(h1)]:py-8",
				"has-[>:first-child:is(h2)]:py-6",
				"has-[>:first-child:is(h3)]:py-3",
				"has-[>:first-child:is(h4)]:py-2",
				"has-[>:first-child:is(h5,h6)]:py-1",
				className,
			)}
			{...props}
		/>
	);
}

function H1({
	className,
	children,
	...props
}: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn(
				"font-heading font-bold text-foreground text-3xl/tight tracking-tight scroll-m-20",
				"mt-16 first:mt-0 [&>strong]:font-bold [&+p]:mt-4!",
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
				"font-heading font-semibold text-foreground text-2xl/tight tracking-tight scroll-m-20",
				"mt-12 first:mt-0 [&>strong]:font-semibold [&+p]:mt-4!",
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
				"font-heading font-semibold text-foreground text-xl/tight tracking-tight scroll-m-20",
				"mt-8 first:mt-0 [&>strong]:font-semibold [&+p]:mt-4!",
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
				"font-heading font-semibold text-foreground text-lg/tight tracking-tight scroll-m-20",
				"mt-4 first:mt-0 [&>strong]:font-semibold [&+p]:mt-2!",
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
				"font-heading font-medium text-foreground text-base/tight tracking-tight scroll-m-20",
				"mt-4 first:mt-0 [&>strong]:font-medium [&+p]:mt-2!",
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
				"font-heading font-medium text-foreground text-base/tight tracking-tight scroll-m-20",
				"mt-4 first:mt-0 [&>strong]:font-medium [&+p]:mt-2!",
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
				"text-pretty leading-relaxed wrap-break-word not-first:mt-8 [&+p]:mt-4!",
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
			className={cn("my-8 border-t has-[+h1]:mt-16 has-[+h2]:mt-12", className)}
			{...props}
		/>
	);
}

function UL({ className, children, ...props }: React.ComponentProps<"ul">) {
	return (
		<ul
			className={cn(
				"my-4 first:mt-0 last:mb-0 pl-6 list-disc list-outside marker:text-primary",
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
				"my-4 first:mt-0 last:mb-0 pl-6 list-decimal list-outside marker:text-primary",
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
				"my-1 first:mt-0 last:mb-0 pl-1 leading-relaxed",
				"[&_ul]:mt-1! [&_ol]:mt-1! [&_img[srcset]]:my-4!",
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
				"ring-1 ring-foreground/5 dark:ring-foreground/10",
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
				"flex gap-6 my-12 first:mt-0 last:mb-0 font-serif text-center [&_p]:text-balance",
				className,
			)}
			{...props}
		>
			<div
				data-slot="blockquote-content"
				className="flex-1 min-w-0"
			>
				<Twemoji>{children}</Twemoji>
			</div>
		</blockquote>
	);
}

const asideVariants = cva(
	[
		"flex gap-3 my-4 first:mt-0 last:mb-0 pl-1 bg-card text-sm text-card-foreground leading-relaxed ring-1 ring-foreground/5 dark:ring-foreground/10 rounded-2xl shadow-md",
		"[--py:--spacing(3)] [--pr:calc(var(--py)+(1lh-1cap)/2)] pr-(--pr) py-(--py)",
		"[&>svg]:shrink-0 [&>svg]:pointer-events-none",
	],
	{
		variants: {
			variant: {
				info: "[--aside-color:var(--card-foreground)]",
				success: "[--aside-color:var(--color-green-500)]",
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
					variant === "spoiler" && "transition-[outline-color,filter] ease-in-out blur-sm will-change-[filter]",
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
		"outline-transparent outline-offset-2 rounded-full transition-all",
		"focus-visible:outline-2 focus-visible:outline-primary",
		"[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
	],
	{
		variants: {
			variant: {
				default: "text-foreground underline underline-offset-2 [text-underline-position:from-font] decoration-foreground/40 hover:decoration-foreground",
				hover: "shrink-0 inline-flex items-center justify-center gap-1.5 w-max font-medium text-sm text-muted-foreground hover:text-foreground focus-visible:text-foreground",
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
	const isExternal = !(s.startsWith("/") || s.startsWith("#"));

	const label = s.startsWith("#user-content-fn-") ? `[${children}]` : children;

	return (
		<NextLink
			href={href}
			className={cn(linkVariants({ variant }), className)}
			target={isExternal ? "_blank" : undefined}
			rel={isExternal ? "noopener noreferrer" : undefined}
			{...props}
		>
			{label}
		</NextLink>
	);
}

function ButtonLink({
	className,
	variant = "default",
	size = "default",
	href,
	...props
}: React.ComponentProps<typeof NextLink> & VariantProps<typeof buttonVariants>) {
	return (
		<Link
			href={href}
			variant="nothing"
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	);
}

function IFrame({
	className,
	...props
}: React.ComponentProps<"iframe">) {
	return (
		<iframe
			className={cn("w-full aspect-video rounded-2xl", className)}
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerPolicy="strict-origin-when-cross-origin"
			allowFullScreen
			loading="lazy"
			{...props}
		/>
	);
}

export {
	Section,
	H1, H2, H3, H4, H5, H6,
	P, Muted, HR, UL, OL, LI,
	Code, Blockquote, Aside,
	Link, ButtonLink, IFrame,
};