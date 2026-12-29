"use client";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ShadcnProvider } from "@/lib/theme/provider";

// Components & UI
import { Toaster } from "@/components/ui/sonner";



export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<NuqsAdapter>
			<ThemeProvider
				attribute="class"
				defaultTheme="system"
				enableSystem
				disableTransitionOnChange
				scriptProps={{
					type: typeof window === "undefined" ? "text/javascript" : "application/json",
					suppressHydrationWarning: true,
				}}
			>
				<ShadcnProvider>
					<TooltipProvider>
						{children}
						<Toaster />
					</TooltipProvider>
				</ShadcnProvider>
			</ThemeProvider>
		</NuqsAdapter>
	);
}