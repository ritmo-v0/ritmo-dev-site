import { getTranslations } from "next-intl/server";

// Components & UI
import { Container } from "@/components/ui/container";
import { TapArea } from "@/components/main/tools/tempus/tap-area";
import { MetronomeCard } from "@/components/main/tools/tempus/metronome-card";
import { AllTapsCard, LastTapsCard } from "@/components/main/tools/tempus/taps-cards";



export default async function TempusPage() {
	const t = await getTranslations("tools.tempus");

	return (
		<Container
			className="grid gap-4 grid-cols-2 md:grid-cols-3"
			render={<main />}
		>
			<h1 className="sr-only">{t("title")}</h1>
			<TapArea className="col-span-full max-md:order-1" />
			<LastTapsCard />
			<AllTapsCard />
			<MetronomeCard className="max-md:col-span-full max-md:-order-1" />
		</Container>
	);
}