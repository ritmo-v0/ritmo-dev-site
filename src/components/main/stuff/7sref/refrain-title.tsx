"use client";
import { useRef, useState } from "react";
import { cn } from "cn";

// Components & UI
import { motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";

// Constants & Variables
import { YOMIBITO_SHIRAZU_TITLE } from "@/lib/7sref/yomibito-shirazu";



export function RefrainTitle() {
	const ref = useRef(null);
	const isInView = useInView(ref, { margin: "0px 0px -20px 0px" });
	const [title, setTitle] = useState("refrain");

	return (
		<Button
			ref={ref}
			title="Show spoiler"
			variant="nothing"
			className="flex h-auto mx-auto p-0 rounded-none"
			onClick={() => {
				const hidden = YOMIBITO_SHIRAZU_TITLE;
				if (title !== hidden) setTitle(hidden);
			}}
		>
			<motion.div
				className={cn(
					"grid grid-flow-col gap-2 md:gap-4",
					!isInView && "grid-stack",
				)}
				layout
			>
				{title.split("").map((char, index) => (
					<div
						key={index}
						className="grid size-8 xs:size-12 md:size-20 border border-foreground"
					>
						<span className="place-self-center block text-lg xs:text-3xl md:text-6xl translate-y-[-0.05em]">
							{char}
						</span>
					</div>
				))}
			</motion.div>
		</Button>
	);
}