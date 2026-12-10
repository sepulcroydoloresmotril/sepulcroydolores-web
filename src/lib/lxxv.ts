import { SHOW_LXXV_ANIVERSARIO } from "astro:env/server";

/** true solo si SHOW_LXXV_ANIVERSARIO=true en el entorno. */
export function isLxxvVisible(): boolean {
	return SHOW_LXXV_ANIVERSARIO === true;
}

/** Quita los elementos marcados con `lxxv: true` si el LXXV está oculto. */
export function filterLxxv<T extends { lxxv?: boolean }>(items: readonly T[]): T[] {
	return isLxxvVisible() ? [...items] : items.filter((item) => !item.lxxv);
}

/**
 * Prefijos de ruta (en español, sin /en) que devuelven 404 mientras el LXXV esté oculto.
 * Los aplica src/middleware.ts tanto a la ruta española como a la inglesa.
 */
export const lxxvGatedPrefixes = [
	"/lxxv-aniversario",
	// Obra social que nace con el LXXV (becas, Jesús Abandonado, campaña de Navidad y gala).
	"/obra-social/becas-ave-maria",
	"/obra-social/jesus-abandonado",
	"/obra-social/campanas",
] as const;

export function isLxxvGatedPath(pathname: string): boolean {
	const spanish = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
	return lxxvGatedPrefixes.some((prefix) => spanish === prefix || spanish.startsWith(`${prefix}/`));
}
