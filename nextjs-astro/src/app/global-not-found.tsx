import "./globals.css";
import type { Metadata } from "next";
import RootLayout from "@/components/layout/RootLayout";
import NotFoundView from "@/views/not-found/not-found";
import GlobalNotFoundSwitch from "@/views/not-found/GlobalNotFoundSwitch";

export const metadata: Metadata = { title: "404" };

/**
 * 404 de URLs que no existen (Next no puede componer un 404 con dos root layouts: ver MIGRATION.md).
 * Reutiliza RootLayout (fuentes, tema, analítica) y la misma vista que las páginas error-404;
 * el idioma se decide en cliente según la ruta (las dos versiones llegan renderizadas).
 */
export default function GlobalNotFound() {
	return (
		<RootLayout locale="es">
			<GlobalNotFoundSwitch es={<NotFoundView locale="es" />} en={<NotFoundView locale="en" />} />
		</RootLayout>
	);
}
