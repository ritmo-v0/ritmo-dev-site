import { getTranslations } from "next-intl/server";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { H1, Image } from "@/components/typography";
import { Button } from "@/components/ui/button";

// Icons & Images
import { IconArrowBackUp } from "@tabler/icons-react";

// Constants & Variables
import { RITMO_DEV_CDN } from "@/lib/csp";
import { ARTICLES_PAGE_PATH } from "@/lib/seo/articles";
const NOT_FOUND_IMAGE_URL = `${RITMO_DEV_CDN}/articles/not-found.webp`;



export default async function ArticlesNotFound() {
	const t = await getTranslations("articles");

	return (
		<div className="grid place-content-center min-h-[calc(100svh-2*(--spacing(16)))] gap-y-8">
			<div className="grid gap-8 max-w-md p-4 text-sm text-center">
				<figure className="grid gap-4">
					<div className="relative">
						<Image
							src={NOT_FOUND_IMAGE_URL}
							alt=""
							sizes="(max-width: 28rem) calc(100vw - 2rem), 26rem"
							width={700} height={500}
							loading="eager"
							fetchPriority="high"
						/>
						<div className="absolute inset-0 grid place-content-center mix-blend-plus-lighter">
							<H1 className="max-xs:text-2xl/tight text-white/50 translate-y-[40%]">
								<span>―　</span>
								<span className="uppercase italic">{t("not_found.failed")}</span>
								<span>　―</span>
							</H1>
						</div>
					</div>
					<figcaption className="text-sm/normal text-muted-foreground text-center text-balance">
						{t("not_found.description")}
					</figcaption>
				</figure>
				<div className="flex items-center justify-center gap-4">
					<Button
						role="link"
						render={<NextLink href={ARTICLES_PAGE_PATH} />}
						nativeButton={false}
					>
						<IconArrowBackUp data-icon="inline-start" aria-hidden />
						{t("not_found.back", { articles: t("title") })}
					</Button>
				</div>
			</div>
		</div>
	);
}