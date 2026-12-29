import { cn } from "cn";

// Components & UI
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { buttonVariants } from "@/components/ui/button";

// Icons & Images
import { ChevronDownIcon } from "lucide-react";

// Types & Interfaces
import type { VariantProps } from "class-variance-authority";



function NavigationMenu({
	className,
	children,
	delay = 50,
	closeDelay = 0,
	align = "center",
	...props
}: NavigationMenuPrimitive.Root.Props &
	Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
	return (
		<NavigationMenuPrimitive.Root
			data-slot="navigation-menu"
			delay={delay}
			closeDelay={closeDelay}
			className={cn(
				"group/navigation-menu flex-1 flex items-center justify-center max-w-max",
				className,
			)}
			{...props}
		>
			{children}
			<NavigationMenuPositioner align={align} />
		</NavigationMenuPrimitive.Root>
	);
}

function NavigationMenuList({ className, ...props }: NavigationMenuPrimitive.List.Props) {
	return (
		<NavigationMenuPrimitive.List
			data-slot="navigation-menu-list"
			className={cn(
				"group flex-1 flex items-center justify-center gap-0 list-none",
				className,
			)}
			{...props}
		/>
	);
}

function NavigationMenuItem({
	className,
	...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
	return (
		<NavigationMenuPrimitive.Item
			data-slot="navigation-menu-item"
			className={cn(className)}
			{...props}
		/>
	);
}

function NavigationMenuTrigger({
	className,
	children,
	size = "default",
	...props
}: NavigationMenuPrimitive.Trigger.Props &
	Pick<VariantProps<typeof buttonVariants>, "size">) {
	return (
		<NavigationMenuPrimitive.Trigger
			data-slot="navigation-menu-trigger"
			className={cn(
				buttonVariants({ variant: "ghost", size }),
				"group/navigation-menu-trigger not-data-popup-open:text-foreground/80",
				className,
			)}
			{...props}
		>
			{children}
			<NavigationMenuPrimitive.Icon className="transition-transform ease-out duration-300 data-popup-open:rotate-180">
				<ChevronDownIcon data-icon="inline-end" aria-hidden />
			</NavigationMenuPrimitive.Icon>
		</NavigationMenuPrimitive.Trigger>
	);
}

function NavigationMenuContent({ className, ...props }: NavigationMenuPrimitive.Content.Props) {
	return (
		<NavigationMenuPrimitive.Content
			data-slot="navigation-menu-content"
			className={cn(
				"h-full p-2 [transition:translate_300ms_var(--ease-out),opacity_150ms_ease] data-instant:transition-none",
				"data-starting-style:opacity-0 data-ending-style:opacity-0",
				"data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2",
				"data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
				className,
			)}
			{...props}
		/>
	);
}

function NavigationMenuPositioner({
	className,
	align = "center",
	alignOffset = 0,
	side = "bottom",
	sideOffset = 8,
	collisionPadding = 16,
	...props
}: NavigationMenuPrimitive.Positioner.Props) {
	return (
		<NavigationMenuPrimitive.Portal>
			<NavigationMenuPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				side={side}
				sideOffset={sideOffset}
				collisionPadding={collisionPadding}
				className={cn(
					"max-w-(--available-width) w-(--positioner-width) h-(--positioner-height)",
					"transition-[top,left,right,bottom] data-instant:transition-none ease-out duration-300",
					"data-[side=bottom]:before:-top-2.5 data-[side=bottom]:before:inset-s-0 data-[side=bottom]:before:inset-e-0",
					className,
				)}
				{...props}
			>
				<NavigationMenuPrimitive.Popup className={cn(
					"relative w-(--popup-width) h-(--popup-height) bg-popover text-popover-foreground ring ring-foreground/5 dark:ring-foreground/10 outline-none rounded-2xl shadow",
					"transition-[scale,opacity,width,height] origin-(--transform-origin) ease-out duration-300",
					"data-starting-style:scale-95 data-starting-style:opacity-0",
					"data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-250",
				)}>
					<NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
				</NavigationMenuPrimitive.Popup>
			</NavigationMenuPrimitive.Positioner>
		</NavigationMenuPrimitive.Portal>
	);
}

function NavigationMenuLink({ className, ...props }: NavigationMenuPrimitive.Link.Props) {
	return (
		<NavigationMenuPrimitive.Link
			data-slot="navigation-menu-link"
			className={cn(
				"flex items-center gap-2 px-3 py-2 text-sm outline-transparent transition-colors",
				"hover:bg-muted focus:bg-muted focus-visible:outline-2 focus-visible:outline-primary",
				"data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted not-data-active:text-foreground/80",
				"in-data-[slot=navigation-menu-content]:p-3 in-data-[slot=navigation-menu-content]:rounded-xl",
				"in-data-[slot=navigation-menu-content]:focus:ring-0 in-data-[slot=navigation-menu-content]:focus:outline-none",
				"[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
				className,
			)}
			{...props}
		/>
	);
}

export {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	NavigationMenuPositioner,
};