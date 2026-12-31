/**
 * Theme alternativo "Rompedor": la misma web bajo /theme-r/, con otro diseño.
 *
 * src/middleware.ts quita el prefijo, marca la petición en `Astro.locals.theme` y sirve la página
 * de siempre. Los componentes compartidos eligen su versión según ese valor; las páginas no saben
 * nada del prefijo: los enlaces internos se lo ponen aquí, sobre el HTML ya generado.
 */
export const THEME_PREFIX = "/theme-r";

const PREFIX = /^\/theme-r(?=\/|$)/;
/** Archivos y rutas internas que no llevan prefijo (recursos, formularios externos y el propio prefijo). */
const UNPREFIXED = /^\/(?:_|@|img\/|fonts\/|src\/|node_modules\/|theme-r(?:\/|[?#]|$)|(?:en\/)?formulario(?:[?#]|$))/;
const FILE = /\.[a-z0-9]{2,5}(?:[?#]|$)/i;
/** Etiquetas que navegan, con sus atributos (admite ">" dentro de comillas). */
const NAVIGATION_TAG = /<(?:a|area|form)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;

export function isThemePath(pathname: string): boolean {
	return PREFIX.test(pathname);
}

/** Ruta real de la página, sin el prefijo del theme. */
export function stripTheme(pathname: string): string {
	return pathname.replace(PREFIX, "") || "/";
}

/** Añade el prefijo a un enlace interno; deja intactos los externos, las anclas y los archivos. */
export function withTheme(href: string): string {
	if (!href.startsWith("/") || href.startsWith("//") || UNPREFIXED.test(href) || FILE.test(href)) return href;
	return href === "/" ? THEME_PREFIX : THEME_PREFIX + href;
}

/** Respuesta de una página bajo /theme-r/: enlaces y redirecciones con prefijo, y sin indexar. */
export async function themeResponse(response: Response): Promise<Response> {
	const headers = new Headers(response.headers);
	headers.set("X-Robots-Tag", "noindex, nofollow");

	const location = headers.get("Location");
	if (location) headers.set("Location", withTheme(location));

	if (!headers.get("Content-Type")?.includes("text/html")) {
		return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
	}

	const html = (await response.text()).replace(NAVIGATION_TAG, (tag) =>
		tag.replace(/(\s(?:href|action)=")([^"]*)"/i, (_, attribute: string, href: string) => `${attribute}${withTheme(href)}"`),
	);
	headers.delete("Content-Length");
	return new Response(html, { status: response.status, statusText: response.statusText, headers });
}
