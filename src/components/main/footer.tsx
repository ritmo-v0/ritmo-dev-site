// Components & UI
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

// Constants & Variables
import { PERSON_HANDLE, SOCIAL_LINKS } from "@/lib/seo";
const COPYRIGHT_NOTICE = `© ${new Date().getFullYear()} ${PERSON_HANDLE}`;



export function Footer() {
	return (
		<Container
			className="flex flex-col gap-2 py-8 text-sm text-muted-foreground bg-background"
			render={<footer />}
			width={720}
		>
			<nav className="grid justify-items-center mx-auto">
				<ul className="flex items-center">
					{SOCIAL_LINKS.map(link => (
						<li key={link.label}>
							<Button
								role="link"
								title={link.label}
								variant="ghost"
								size="icon"
								className="pointer-coarse:size-10 not-hover:text-muted-foreground"
								nativeButton={false}
								render={
									<a
										href={link.url}
										target="_blank"
										rel="noopener noreferrer"
									/>
								}
							>
								<link.icon />
							</Button>
						</li>
					))}
				</ul>
			</nav>
			<div className="flex max-xs:flex-col items-center justify-center gap-2 text-xs">
				<span className="text-muted-foreground text-center text-balance">
					{COPYRIGHT_NOTICE}
				</span>
			</div>
		</Container>
	);
}