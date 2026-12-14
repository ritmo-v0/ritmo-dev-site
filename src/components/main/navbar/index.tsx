import { getTranslations } from "next-intl/server";
import { cn } from "cn";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { NavLinkItem } from "./nav-link-item";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/common/mode-toggle";
import { ThemeSelect } from "@/components/common/theme-select";
import { LocaleSelect } from "@/components/common/locale-select";
import { H3, Muted } from "@/components/typography";
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

// Icons & Images
import {
	IconArchive,
	IconBook,
	IconBox,
	IconSettings,
} from "@tabler/icons-react";
import { RitmoIcon } from "@/components/common/icons";

// Types & Interfaces
import type { Icon } from "@tabler/icons-react";
type NavItem = {
	id: string;
	icon: Icon;
	items?: string[];
};

// Constants & Variables
const NAV_ITEMS: NavItem[] = [
	{
		id: "articles",
		icon: IconBook,
	},
	{
		id: "tools",
		icon: IconBox,
	},
	{
		id: "stuff",
		icon: IconArchive,
		items: ["7sref", "iroduku-pgm", "inm-clock"],
	},
];



export function Navbar() {
	return (
		<div className={cn(
			"fixed left-0 top-0 content-center",
			"w-full h-(--navbar-height) px-4 py-3 z-50 pointer-events-none",
		)}>
			<div className={cn(
				"flex items-center gap-2 mx-auto max-w-max pointer-events-auto",
				"*:bg-background/40 *:rounded-full",
				"*:ring *:ring-foreground/5 *:dark:ring-foreground/10",
				"*:backdrop-blur-md *:backdrop-saturate-200",
				"*:backdrop-brightness-150 *:dark:backdrop-brightness-80",
			)}>
				<div>
					<Button
						role="link"
						variant="ghost"
						size="icon"
						render={<NextLink href="/" />}
						nativeButton={false}
					>
						<RitmoIcon viewBox="3 3 18 18" className="p-0.5" />
					</Button>
				</div>
				<NavigationMenu>
					<NavigationMenuList>
						{NAV_ITEMS.map(item => item.items
							? <NavMenuItem key={item.id} {...item} items={item.items} />
							: <NavLink key={item.id} {...item} />
						)}
					</NavigationMenuList>
				</NavigationMenu>
				<div>
					<Settings />
				</div>
			</div>
		</div>
	);
}

async function NavLink({ id, icon: Icon }: NavItem) {
	const t = await getTranslations(id);

	return (
		<NavLinkItem
			href={`/${id}`}
			label={t("title")}
			icon={<Icon className="max-xs:hidden" aria-hidden />}
		/>
	);
}

async function NavMenuItem({ id, icon: Icon, items }: Required<NavItem>) {
	const t = await getTranslations(id);

	return (
		<NavigationMenuItem>
			<NavigationMenuTrigger className="xs:ps-2.5">
				<Icon className="max-xs:hidden" />
				{t("title")}
			</NavigationMenuTrigger>
			<NavigationMenuContent className="max-w-74" keepMounted>
				<ul className="grid">
					{items.map(itemId => (
						<li key={itemId}>
							<NavigationMenuLink
								className="grid gap-1"
								closeOnClick={true}
								render={<NextLink href={`/${id}/${itemId}`} />}
							>
								<H3 className="text-base/tight [&+p]:mt-0!">
									{t(`${itemId}.title`)}
								</H3>
								<Muted>
									{t(`${itemId}.description`)}
								</Muted>
							</NavigationMenuLink>
						</li>
					))}
				</ul>
			</NavigationMenuContent>
		</NavigationMenuItem>
	);
}

async function Settings() {
	const t = await getTranslations("common");

	return (
		<Popover>
			<PopoverTrigger render={
				<Button
					variant="ghost"
					size="icon"
					className="not-data-popup-open:text-foreground/80 data-popup-open:[&_svg]:rotate-90"
					aria-label={t("settings")}
				>
					<IconSettings
						className="transition-[rotate] ease-out duration-500"
						aria-hidden
					/>
				</Button>
			} />
			<PopoverContent>
				<ul className="grid gap-2 pl-2">
					<li className="flex items-center gap-4 text-sm">
						Mode
						<ModeToggle className="ml-auto" />
					</li>
					<li className="flex items-center gap-4 text-sm">
						Theme
						<ThemeSelect className="ml-auto w-34" />
					</li>
					<li className="flex items-center gap-4 text-sm">
						Language
						<LocaleSelect className="ml-auto w-34" />
					</li>
				</ul>
			</PopoverContent>
		</Popover>
	);
}