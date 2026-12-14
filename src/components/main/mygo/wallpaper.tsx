"use client";
import { useState } from "react";
import { useMyGOStore } from "@/lib/mygo/store";
import { cn } from "cn";

// Components & UI
import Image from "next/image";
import { motion } from "motion/react";
const MotionImage = motion.create(Image);

// Constants & Variables
import { TRANSITION_200_30, getChildVariants } from "@/lib/transitions";



export function Wallpaper() {
	const { image, blur, opacity } = useMyGOStore();
	const [isLoaded, setIsLoaded] = useState(false);

	const IMAGE_VARIANTS = getChildVariants(
		{ opacity: 0, filter: `blur(${blur / 2}px)` },
		{
			opacity,
			filter: `blur(${blur}px)`,
			transition: TRANSITION_200_30,
			...(blur === 0 && { transitionEnd: { filter: "none" } }),
		}
	);

	return image ? (
		<MotionImage
			src={image}
			alt=""
			className={cn(
				"absolute inset-0 size-full object-cover scale-110 -z-1",
				"select-none pointer-events-none",
			)}
			variants={IMAGE_VARIANTS}
			initial="hidden"
			animate={isLoaded ? "visible" : "hidden"}
			onLoad={() => setIsLoaded(true)}
			width={0} height={0}
			loading="eager"
			fetchPriority="high"
			unoptimized
			aria-hidden
		/>
	) : null;
}