export { getTranslations, translations, type Translations } from "../locales";

export type Locale = "es" | "en";

export function getLocale(pathname: string): Locale {
	return /^\/en(?:\/|$)/.test(pathname) ? "en" : "es";
}

export function localizedPath(pathname: string, locale: Locale): string {
	const spanishPath = pathname.replace(/^\/en(?=\/|$)/, "") || "/";

	if (locale === "es") {
		return spanishPath;
	}

	return spanishPath === "/" ? "/en" : `/en${spanishPath}`;
}

/** Localiza un enlace interno (ruta española); deja intactos enlaces externos, mailto:, tel: y anclas. */
export function localizeHref(href: string, locale: Locale): string {
	if (!href.startsWith("/") || href.startsWith("//")) return href;
	return localizedPath(href, locale);
}
