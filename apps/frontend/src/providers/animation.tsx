import { domAnimation, LazyMotion } from "motion/react";
import type { PropsWithChildren } from "react";

export type AnimationProviderProps = PropsWithChildren;

export function AnimationProvider({ children }: AnimationProviderProps) {
	return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
