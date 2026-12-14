"use client";
import { usePathname } from "next/navigation";

// Components & UI
import { Link as NextLink } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
	NavigationMenuItem,
	NavigationMenuLink,
} from "@/components/ui/navigation-menu";

// Types & Interfaces
type NavLinkItemProps = {
	href: string;
	label: string;
	icon: React.ReactNode;
};



export function NavLinkItem({ href, label, icon }: NavLinkItemProps) {
	const pathname = usePathname();
	const active = pathname === href || pathname.startsWith(`${href}/`);

	return (
		<NavigationMenuItem>
			<NavigationMenuLink
				className="gap-1.5"
				active={active}
				render={
					<Button
						role="link"
						variant="ghost"
						className="xs:ps-2.5"
						render={<NextLink href={href} />}
						nativeButton={false}
					/>
				}
			>
				{icon}
				{label}
			</NavigationMenuLink>
		</NavigationMenuItem>
	);
}