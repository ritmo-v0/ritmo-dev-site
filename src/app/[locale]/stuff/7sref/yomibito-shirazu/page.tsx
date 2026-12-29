import { getLocale } from "next-intl/server";
import { cn } from "cn";

// Components & UI
import { LyricsSection } from "@/components/main/stuff/7sref/lyrics-section";
import { SerifuSection } from "@/components/main/stuff/7sref/serifu-section";
import { HR, IFrame } from "@/components/typography";
import { Pre } from "@/components/typography/pre";

// Constants & Variables
import {
	YOMIBITO_SHIRAZU_CODE_INTRO,
	YOMIBITO_SHIRAZU_CODE_OUTRO,
	YOMIBITO_SHIRAZU_LYRICS,
	YOMIBITO_SHIRAZU_TITLE,
} from "@/lib/7sref/yomibito-shirazu";



export default async function YomibitoShirazuPage() {
	const locale = await getLocale();

	return (
		<main>
			<article className="grid grid-cols-1 gap-16 tracking-wider">
				<header>
					<h1 className="sr-only">{YOMIBITO_SHIRAZU_TITLE}</h1>
					<IFrame
						src="https://www.youtube-nocookie.com/embed/vEhZzJM-8DM"
						title="ヨミビトシラズ - Limonène [maimai でらっくす]"
					/>
				</header>

				{/* Intro */}
				<SerifuSection lines={YOMIBITO_SHIRAZU_LYRICS[0]} locale={locale} />
				<section>
					<Pre code={YOMIBITO_SHIRAZU_CODE_INTRO} />
				</section>

				{/* Main */}
				<HR className="my-0" />
				{YOMIBITO_SHIRAZU_LYRICS.slice(1, -2).map((lines, index) => (
					<LyricsSection
						key={index}
						lyrics={lines}
						locale={locale}
					/>
				))}

				{/* Outro */}
				<SerifuSection
					lines={YOMIBITO_SHIRAZU_LYRICS[YOMIBITO_SHIRAZU_LYRICS.length - 2]}
					locale={locale}
				/>
				<HR className="my-0" />
				<LyricsSection
					lyrics={YOMIBITO_SHIRAZU_LYRICS[YOMIBITO_SHIRAZU_LYRICS.length - 1]}
					locale={locale}
				/>
				<section>
					<Pre
						className={cn(
							"bg-[#0100FF] **:bg-[#0100FF] **:text-white",
							"rounded-none after:inset-ring-0",
						)}
						code={YOMIBITO_SHIRAZU_CODE_OUTRO}
					/>
				</section>
			</article>
		</main>
	);
}