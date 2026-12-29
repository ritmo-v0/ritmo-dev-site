import { cn } from "cn";

// Components & UI
import { MuxBackgroundVideo } from "@videojs/react/media/mux-background-video";
import { H1, Muted } from "@/components/typography";

// Constants & Variables
import { PERSON_NAME, PERSON_NAME_ZH } from "@/lib/seo";
const MUX_PLAYBACK_ID = "y59sBUGIp00f9LNwFpbb5ikGzLfJLdOYT34dfHejsgjc";
const MUX_VIDEO_URL = `https://stream.mux.com/${MUX_PLAYBACK_ID}.m3u8` as const;
const MUX_POSTER_URL = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.webp?time=0&width=1920` as const;



export function HeroSection({ id }: { id: string }) {
	return (
		<section id={id} className="relative grid place-content-center h-lvh isolate">
			<div className={cn(
				"flex items-center gap-16 select-none",
				"text-center text-shadow-[0px_0px_6em_white]",
			)}>
				<div className="grid *:mix-blend-plus-lighter">
					<H1 className="font-semibold text-white/50 text-6xl/tight">
						{PERSON_NAME} {PERSON_NAME_ZH}
					</H1>
					<Muted className="text-white/30 text-3xl">
						{`<PersonalWebsite />`}
					</Muted>
				</div>
			</div>
			<MuxBackgroundVideo
				className="absolute size-full object-cover pointer-events-none -z-1"
				src={MUX_VIDEO_URL}
				poster={MUX_POSTER_URL}
				crossOrigin="anonymous"
				aria-hidden
			/>
		</section>
	);
}