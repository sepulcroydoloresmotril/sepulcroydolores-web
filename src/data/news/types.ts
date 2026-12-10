import type { ImageKey } from "../images";
import type { Localized } from "../types";

export type NewsCategory = "cultos" | "caridad" | "juventud" | "aniversario" | "patrimonio";

export interface NewsItem {
	/** Identificador para la URL (kebab-case, único). */
	slug: string;
	/** Fecha ISO (YYYY-MM-DD). */
	date: string;
	category: NewsCategory;
	title: Localized;
	summary: Localized;
	/** Párrafos por idioma. */
	body?: { es: string[]; en: string[] };
	/** Clave del registro de imágenes. */
	image?: ImageKey;
	/** Id del álbum de la galería con las fotografías del acto. */
	album?: string;
	/** Se muestra en grande al principio del listado (la más reciente de las destacadas). */
	featured?: boolean;
	/** Solo visible con SHOW_LXXV_ANIVERSARIO=true. */
	lxxv?: boolean;
}
