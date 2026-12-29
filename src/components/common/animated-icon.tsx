"use client";
import { cn } from "cn";

// Components
import { motion } from "motion/react";

// Types & Interfaces
import type { Variants } from "motion/react";

// Constants & Variables
const ANIMATED_ICON_VARIANTS: Variants = {
	initial: { scale: 0.8, opacity: 0, filter: "blur(2px)" },
	animate: { scale: 1, opacity: 1, filter: "blur(0px)" },
	exit: { scale: 0.8, opacity: 0, filter: "blur(2px)" },
};



export function AnimatedIcon({
	className,
	...props
}: React.ComponentProps<typeof motion.span>) {
	return (
		<motion.span
			className={cn("inline-flex", className)}
			variants={ANIMATED_ICON_VARIANTS}
			initial="initial"
			animate="animate"
			exit="exit"
			transition={{ duration: 0.15 }}
			aria-hidden
			{...props}
		/>
	);
}