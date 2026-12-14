import { getTranslations } from "next-intl/server";

// Components & UI
import { ToolList } from "@/components/main/tools/list";
import { Container } from "@/components/ui/container";
import { H1, Link, P } from "@/components/typography";

// Constants & Variables
const NUANCED_URL = "https://github.com/nuance-dev#-im-building-26-native-macos-apps-one-for-each-letter-of-the-alphabet";



export default async function ToolsPage() {
	const t = await getTranslations("tools");

	return (
		<Container
			className="grid gap-8 max-sm:pt-4"
			render={<main />}
		>
			<header>
				<H1 className="[&+p]:mt-1!">
					{t("title")}
				</H1>
				<P className="text-muted-foreground">
					{t.rich("description", {
						a: (chunks) => (
							<Link href={NUANCED_URL}>
								{chunks}
							</Link>
						),
					})}
				</P>
			</header>
			<ToolList />
		</Container>
	);
}