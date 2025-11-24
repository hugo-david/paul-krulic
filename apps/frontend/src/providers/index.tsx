import type { ReactNode } from "react";
import { AnimationProvider } from "@/providers/animation";
import { TanstackQueryProvider } from "@/providers/tanstack-query";
import { TooltipProvider } from "@/providers/tooltip";
import { NuqsProvider } from "@/src/providers/nuqs";
import { SonnerProvider } from "@/src/providers/sonner";

export function Providers({ children }: { children: ReactNode }) {
	return (
		<NuqsProvider>
			<TanstackQueryProvider>
				<AnimationProvider>
					<TooltipProvider>{children}</TooltipProvider>
					<SonnerProvider />
				</AnimationProvider>
			</TanstackQueryProvider>
		</NuqsProvider>
	);
}
