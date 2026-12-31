/**
 * Nombres de View Transition compartidos entre una tarjeta y la cabecera de la página a la que enlaza.
 *
 * La tarjeta y la cabecera calculan el mismo nombre a partir de la ruta española de la página
 * (la que recibe ContentPage en `path`), así la foto y el título "viajan" de una a otra al navegar.
 */

export type SharedPart = "foto" | "titulo";

/** Clase de View Transition por parte, para darles estilo en Layout.astro. */
const CLASSES: Record<SharedPart, string> = { foto: "vt-foto", titulo: "vt-titulo" };

/** Ruta interna sin idioma, consulta, ancla ni barra final; undefined si no sirve para compartir. */
function normalize(path: string): string | undefined {
	if (/^https?:\/\//.test(path) || path.includes("#")) return undefined;
	const clean = path.split("?")[0].replace(/^\/en(?=\/|$)/, "").replace(/\/+$/, "");
	return clean || "/";
}

/** Estilo en línea con el nombre compartido, o undefined si la ruta no admite transición. */
export function sharedTransition(path: string, part: SharedPart): string | undefined {
	const clean = normalize(path);
	if (!clean) return undefined;
	const slug = clean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "inicio";
	return `view-transition-name: ${part}-${slug}; view-transition-class: ${CLASSES[part]}`;
}
