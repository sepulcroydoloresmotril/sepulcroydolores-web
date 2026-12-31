import type { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import NavigationEvents from "@/components/transitions/NavigationEvents";
import PartialNavEvents from "@/components/transitions/PartialNavEvents";
import type { Locale } from "@/lib/i18n";
import { fontFacesCss, garamondLatin, latoLatin } from "./fonts";

/**
 * Antes del primer pintado: aplica el tema guardado por el Header ("theme" en localStorage, por defecto "dark").
 * Evita el parpadeo del <html class="dark"> del servidor en quien eligió el tema claro (la navegación entre
 * idiomas es una carga completa: hay dos root layouts).
 */
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(_){}`;

/**
 * Equivalente de la parte "documento" de src/layouts/Layout.astro: <html class="dark">, fuentes, body, analítica.
 * Lo usan los dos root layouts: app/(es)/layout.tsx y app/(en)/en/layout.tsx.
 *
 * Header y Footer NO van aquí. En Astro cada página decidía `header`/`footer` por props de Layout; en Next
 * los pone el componente de página mediante <PageShell> (components/layout/PageShell.tsx).
 */
export default function RootLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
	return (
		<html lang={locale} className="dark" suppressHydrationWarning>
			{/* eslint-disable-next-line @next/next/no-head-element -- app router: <head> propio del root layout (fuentes, tema). */}
			<head>
				<meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<style dangerouslySetInnerHTML={{ __html: fontFacesCss }} />
				<link rel="preload" href={garamondLatin} as="font" type="font/woff2" crossOrigin="anonymous" />
				<link rel="preload" href={latoLatin} as="font" type="font/woff2" crossOrigin="anonymous" />
			</head>
			<body className="bg-brand-pearl text-brand-black antialiased dark:bg-brand-black dark:text-brand-pearl">
				{children}
				<NavigationEvents />
				<PartialNavEvents />
				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
