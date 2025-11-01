import type { ReactNode } from "react";

import { TanstackQueryProvider } from "@/providers/tanstack-query";
import { NuqsProvider } from "@/src/providers/nuqs";

export function Providers({ children }: { children: ReactNode }) {
	return (
		<NuqsProvider>
			<TanstackQueryProvider>{children}</TanstackQueryProvider>
		</NuqsProvider>
	);
}
