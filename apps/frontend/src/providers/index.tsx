import type { ReactNode } from "react";

import { TanstackQueryProvider } from "@/providers/tanstack-query";
import { NuqsProvider } from "@/src/providers/nuqs";
import { SonnerProvider } from "@/src/providers/sonner";

export function Providers({ children }: { children: ReactNode }) {
	return (
		<NuqsProvider>
			<TanstackQueryProvider>
				{children}
				<SonnerProvider />
			</TanstackQueryProvider>
		</NuqsProvider>
	);
}
