import type { CSSProperties } from "react";
import { sharedTransition, type SharedPart } from "./viewTransitions";

/**
 * Versión para React de `sharedTransition` (que devuelve una cadena de estilo en línea para Astro).
 * Uso: <img style={sharedTransitionStyle(path, "foto")} data-vt="card" />
 */
export function sharedTransitionStyle(path: string, part: SharedPart): CSSProperties | undefined {
	const css = sharedTransition(path, part);
	if (!css) return undefined;
	const [name, cls] = css.split(";").map((rule) => rule.split(":")[1].trim());
	return { viewTransitionName: name, viewTransitionClass: cls } as CSSProperties;
}
