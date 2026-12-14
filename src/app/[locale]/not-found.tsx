import { getTranslations } from "next-intl/server";
import { cn } from "cn";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

// Icons & Images
import { IconArrowBackUp } from "@tabler/icons-react";

// Types & Interfaces
type BeatDiceProps = {
	isActive?: boolean;
	pattern?: Array<1 | 0>;
	currentBeat?: number;
};



export default async function NotFound() {
	const t = await getTranslations("not_found");

	return (
		<Container
			className="grid place-content-center gap-y-8 py-16 h-svh"
			render={<main />}
		>
			<div className="flex items-center gap-4">
				<BeatDice className="bg-chart-1" pattern={[1, 1, 1]} currentBeat={2} isActive />
				<BeatDice className="bg-chart-3" />
				<BeatDice className="bg-chart-4" pattern={[0, 0, 0, 0]} />
				<BeatDice className="bg-chart-5" />
			</div>
			<div className="flex items-center justify-center">
				<Button
					role="link"
					variant="ghost"
					size="lg"
					render={<NextLink href="/" />}
					nativeButton={false}
				>
					<IconArrowBackUp data-icon="inline-start" />
					{t("back")}
				</Button>
			</div>
		</Container>
	);
}

function BeatDice({
	className,
	isActive = false,
	pattern = [1, 1, 1, 1],
	currentBeat = 0,
}: React.ComponentProps<"div"> & BeatDiceProps) {
	return (
		<div
			data-active={isActive}
			className={cn(
				"inline-flex items-center justify-center size-16 data-[active=false]:bg-muted-foreground rounded-2xl",
				"hover:scale-110 transition-transform ease-out duration-300 will-change-transform",
				className,
			)}
		>
			<div className="grid grid-cols-2 gap-3">
				{pattern.map((beat, index) => (
					<div
						key={index}
						className={cn(
							"size-2.5 bg-black rounded-full",
							pattern.length === 3 && "first:col-span-full justify-self-center",
							!beat && "opacity-20",
							(isActive && index < currentBeat) && "bg-white",
						)}
					/>
				))}
			</div>
		</div>
	);
}