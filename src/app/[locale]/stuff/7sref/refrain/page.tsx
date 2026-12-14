import { getLocale } from "next-intl/server";
import { cn } from "cn";

// Components & UI
import { LyricsSection } from "@/components/main/stuff/7sref/lyrics-section";
import { RefrainTitle } from "@/components/main/stuff/7sref/refrain-title";
import { IFrame } from "@/components/typography";
import { Pre } from "@/components/typography/pre";

// Constants & Variables
import {
	REFRAIN_CODE_INTRO,
	REFRAIN_CODE_LOADING,
	REFRAIN_CODE_OUTRO,
	REFRAIN_LYRICS,
	REFRAIN_TITLE,
} from "@/lib/7sref/refrain";



export default async function RefrainPage() {
	const locale = await getLocale();

	return (
		<main>
			<article className="grid grid-cols-1 gap-16 tracking-wider">
				<header>
					<h1 className="sr-only">{REFRAIN_TITLE}</h1>
					<IFrame
						src="https://www.youtube-nocookie.com/embed/-3wzWwhHW3g"
						title="Ref:rain (for 7th Heaven) - カモメサノエレクトリックオーケストラ include Limonène [maimai でらっくす]"
					/>
				</header>

				{/* Intro */}
				<section>
					<div className="px-4 py-12 bg-[#0100FF] **:bg-[#0100FF] **:text-white">
						<p className="pt-8 font-mono text-8xl">:(</p>
						<RefrainPre
							className="rounded-none after:inset-ring-0"
							code={REFRAIN_CODE_INTRO}
						/>
					</div>
				</section>
				<LyricsSection
					className="font-mono"
					lyrics={REFRAIN_LYRICS[0]}
					locale={locale}
				/>
				<LyricsSection
					lyrics={REFRAIN_LYRICS[1]}
					locale={locale}
				/>
				<section className="flex flex-col gap-8">
					<RefrainTitle />
					<RefrainPre
						className="leading-tight"
						code={REFRAIN_CODE_LOADING}
					/>
				</section>

				{/* Main */}
				{REFRAIN_LYRICS.slice(2).map((lines, index) => (
					<LyricsSection key={index} lyrics={lines} locale={locale} />
				))}

				{/* Outro */}
				<section>
					<p className="pb-3 font-mono text-8xl">:)</p>
					<RefrainPre code={REFRAIN_CODE_OUTRO} />
				</section>
			</article>
		</main>
	);
}

function RefrainPre({ className, code }: React.ComponentProps<typeof Pre>) {
	return (
		<Pre
			code={code}
			className={cn(
				"font-mono-7sref font-black text-lg/loose tracking-[20%]",
				className,
			)}
		/>
	);
}