import type { Localized } from "../types";

export type AgendaCategory = "culto" | "acto" | "caridad" | "juventud" | "aniversario" | "patrimonio";

export interface AgendaEvent {
	id: string;
	/** Fecha ISO (YYYY-MM-DD). */
	date: string;
	/** Fecha de fin ISO, si dura varios días. */
	endDate?: string;
	/** Hora en texto libre, p. ej. "20:00". */
	time?: string;
	title: Localized;
	place?: Localized;
	description?: Localized;
	category: AgendaCategory;
	/** Ruta española de la página relacionada (se localiza con localizedPath). */
	href?: string;
	/** Solo visible con SHOW_LXXV_ANIVERSARIO=true. */
	lxxv?: boolean;
}
