import { cn } from "cn";



export function HighlightList({ className, children, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"group/list relative isolate [anchor-scope:--list-active]",
				"**:data-highlight:hover:[anchor-name:--list-active]",
				"not-supports-[position-anchor:--a]:**:data-highlight:hover:bg-muted",
				"dark:not-supports-[position-anchor:--a]:**:data-highlight:hover:bg-muted/50",
				className,
			)}
			{...props}
		>
			{children}
			<div
				aria-hidden
				className={cn(
					"absolute not-supports-[position-anchor:--a]:hidden bg-muted dark:bg-muted/50 rounded-2xl pointer-events-none -z-1",
					"[position-anchor:--list-active] top-[anchor(top)] right-[anchor(right)] bottom-[anchor(bottom)] left-[anchor(left)]",
					"opacity-0 [transition:opacity_150ms,inset_500ms_allow-discrete]",
					"group-has-[[data-highlight]:hover]/list:opacity-100",
					"group-has-[[data-highlight]:hover]/list:[transition:opacity_150ms,inset_300ms_cubic-bezier(0.23,1,0.32,1)]",
				)}
			/>
		</div>
	);
}