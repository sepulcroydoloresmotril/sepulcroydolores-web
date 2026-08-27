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
