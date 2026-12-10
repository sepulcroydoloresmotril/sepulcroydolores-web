import { filterLxxv } from "../../lib/lxxv";
import { generalEvents } from "./general";
import { lxxvEvents } from "./lxxv";
import type { AgendaEvent } from "./types";

export type { AgendaEvent, AgendaCategory } from "./types";

/** Todos los eventos visibles (respeta SHOW_LXXV_ANIVERSARIO), ordenados por fecha. */
export function getAgenda(): AgendaEvent[] {
	return filterLxxv([...generalEvents, ...lxxvEvents]).sort((a, b) => a.date.localeCompare(b.date));
}

/** Próximos `n` eventos desde hoy (inclusive; usa endDate si existe). */
export function getUpcomingEvents(n = 3, from: Date = new Date()): AgendaEvent[] {
	const today = from.toISOString().slice(0, 10);
	return getAgenda()
		.filter((event) => (event.endDate ?? event.date) >= today)
		.slice(0, n);
}
