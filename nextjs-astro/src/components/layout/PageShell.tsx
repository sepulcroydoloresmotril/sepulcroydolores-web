import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Sustituye a las props `header` / `footer` de Layout.astro (`{header && <Header locale={locale} />}` ... `{footer && <Footer ... />}`).
 * Cada vista (src/views/...) envuelve su contenido en <PageShell locale={locale} header footer>.
 *
 * `path` (opcional): ruta pedida originalmente, para páginas servidas por reescritura (404 de páginas ocultas),
 * equivalente a Astro.originPathname. Sin ella el Header usa la ruta del navegador.
 * `spacetop` (opcional): prop `spacetop` de Header.astro.
 */
export default function PageShell({
	locale,
	header = false,
	footer = false,
	path,
	spacetop = false,
	children,
}: {
	locale: Locale;
	header?: boolean;
	footer?: boolean;
	path?: string;
	spacetop?: boolean;
	children: ReactNode;
}) {
	return (
		<>
			{header && <Header locale={locale} path={path} spacetop={spacetop} />}
			{children}
			{footer && <Footer locale={locale} />}
		</>
	);
}
