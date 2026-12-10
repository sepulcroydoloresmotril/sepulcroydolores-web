import type { ImageKey } from "./images";
import type { Localized } from "./types";

export interface Cartel {
	/** Año del Santo Entierro. */
	year: number;
	title?: Localized;
	/** Autor del cartel. */
	author?: string;
	image?: ImageKey;
}

export const carteles: Cartel[] = [
	{
		year: 2026,
		title: { es: "Obra pictórica sobre fotografía de Natalia Ruiz Ruiz", en: "Painting based on a photograph by Natalia Ruiz Ruiz" },
		author: "María del Carmen Puentedura Bautista",
		image: "cartel2026",
	},
];
