/**
 * Páginas ocultas temporalmente, al margen del LXXV (decisión de la Junta pendiente).
 * Rutas españolas sin /en; src/middleware.ts devuelve 404 en ambas lenguas
 * y src/data/navigation.ts las quita del menú. Para publicarlas, bórralas de la lista.
 */
export const hiddenPrefixes: readonly string[] = ["/obra-social/memoria"];

export function isHiddenPath(pathname: string): boolean {
	const spanish = pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/+$/, "") || "/";
	return hiddenPrefixes.some((prefix) => spanish === prefix || spanish.startsWith(`${prefix}/`));
}
