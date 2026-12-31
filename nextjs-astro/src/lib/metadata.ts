import type { Metadata } from "next";
import { localizedPath, type Locale } from "./i18n";
import { SITE_URL } from "./site";

export interface BuildMetadataInput {
	title: string;
	description: string;
	keywords: string;
	/** og:image / twitter:image tal como lo recibía Layout.astro (ruta "/img/..." o URL absoluta). */
	image?: string;
	/** Ruta de la página tal como se sirve (equivale a Astro.url.pathname), p. ej. "/cultos" o "/en/cultos". */
	path: string;
	/** Idioma de la página (informativo: los alternates se calculan desde la ruta). */
	locale?: Locale;
}

/**
 * Reproduce las metas de <head> de src/layouts/Layout.astro:
 * keywords, description, author, Open Graph, Twitter Card, robots y hreflang es/en.
 * El favicon claro/oscuro va en los layouts raíz (metadata.icons) y se hereda.
 */
export function buildMetadata({ title, description, keywords, image, path, locale }: BuildMetadataInput): Metadata {
	const raw = path.startsWith("/") ? path : `/${path}`;
	// Las vistas pasan la ruta española; con locale se sirve la ruta real (/en/...), como Astro.url.pathname.
	const pathname = locale ? localizedPath(raw, locale) : raw;
	const url = SITE_URL + pathname;
	return {
		// Las rutas relativas de og:image se resuelven contra el sitio (Astro las dejaba tal cual).
		metadataBase: new URL(SITE_URL || "http://localhost:3000"),
		title,
		description,
		keywords,
		authors: [{ name: "Fenrig Dev" }],
		openGraph: {
			url,
			type: "website",
			title,
			description,
			images: image ? [image] : undefined,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: image ? [image] : undefined,
		},
		// Next no tiene campo para twitter:url.
		other: { "twitter:url": url },
		robots: { index: true, follow: true },
		alternates: {
			languages: {
				es: SITE_URL + localizedPath(pathname, "es"),
				en: SITE_URL + localizedPath(pathname, "en"),
			},
		},
	};
}
