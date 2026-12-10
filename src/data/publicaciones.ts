import type { Localized } from "./types";

export interface Publicacion {
	id: string;
	title: Localized;
	/** Año o fecha ISO. */
	date: string;
	description?: Localized;
	/** Ruta o URL del PDF (p. ej. /docs/revista-0.pdf). */
	href?: string;
	kind: "revista" | "boletin" | "documento";
}

export const publicaciones: Publicacion[] = [
	{
		id: "revista-santo-entierro-0",
		title: { es: "Revista \"Santo Entierro\", número 0", en: "\"Santo Entierro\" magazine, issue 0" },
		date: "2006",
		description: {
			es: "Primer número de la revista de la cofradía, publicado en 2006.",
			en: "First issue of the confraternity's magazine, published in 2006.",
		},
		kind: "revista",
	},
];
