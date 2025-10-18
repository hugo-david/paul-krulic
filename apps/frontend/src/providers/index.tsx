import type { ReactNode } from "react";

import { TanstackQueryProvider } from "@/providers/tanstack-query";

export function Providers({ children }: { children: ReactNode }) {
	return <TanstackQueryProvider>{children}</TanstackQueryProvider>;
}
