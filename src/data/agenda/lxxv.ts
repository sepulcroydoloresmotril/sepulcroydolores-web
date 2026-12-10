import { translations } from "../../lib/i18n";
import type { AgendaEvent } from "./types";

const es = translations.es.lxxv.agenda;
const en = translations.en.lxxv.agenda;
const place = { es: es.place, en: en.place };

/**
 * Eventos del LXXV Aniversario. Cada uno debe llevar `lxxv: true`.
 * Fechas según la Memoria de actos (programa previsto, pendiente de aprobación eclesiástica).
 */
export const lxxvEvents: AgendaEvent[] = [
	{
		id: "lxxv-besamanos",
		date: "2027-04-01",
		endDate: "2027-04-03",
		title: { es: es.besamanos.title, en: en.besamanos.title },
		place,
		description: { es: es.besamanos.description, en: en.besamanos.description },
		category: "aniversario",
		href: "/lxxv-aniversario/cultos",
		lxxv: true,
	},
	{
		id: "lxxv-misa-inicio",
		date: "2027-04-03",
		title: { es: es.inicio.title, en: en.inicio.title },
		place,
		description: { es: es.inicio.description, en: en.inicio.description },
		category: "culto",
		href: "/lxxv-aniversario/cultos",
		lxxv: true,
	},
	{
		id: "lxxv-corona-dolorosa",
		date: "2027-05-30",
		title: { es: es.corona.title, en: en.corona.title },
		description: { es: es.corona.description, en: en.corona.description },
		category: "culto",
		href: "/lxxv-aniversario/cultos",
		lxxv: true,
	},
	{
		id: "lxxv-triduo",
		date: "2027-09-15",
		endDate: "2027-09-18",
		title: { es: es.triduo.title, en: en.triduo.title },
		place,
		description: { es: es.triduo.description, en: en.triduo.description },
		category: "culto",
		href: "/lxxv-aniversario/cultos",
		lxxv: true,
	},
	{
		id: "lxxv-salida-extraordinaria",
		date: "2027-09-18",
		title: { es: es.salida.title, en: en.salida.title },
		description: { es: es.salida.description, en: en.salida.description },
		category: "aniversario",
		href: "/lxxv-aniversario/salida-extraordinaria",
		lxxv: true,
	},
	{
		id: "lxxv-misa-clausura",
		date: "2028-04-07",
		title: { es: es.clausura.title, en: en.clausura.title },
		place,
		description: { es: es.clausura.description, en: en.clausura.description },
		category: "culto",
		href: "/lxxv-aniversario/cultos",
		lxxv: true,
	},
];
