import { translations } from "../../lib/i18n";
import type { NewsItem } from "./types";

const es = translations.es.lxxv.news;
const en = translations.en.lxxv.news;

/** Noticias del LXXV Aniversario. Cada una debe llevar `lxxv: true`. */
export const lxxvNews: NewsItem[] = [
	{
		slug: "presentacion-lxxv-aniversario",
		// Fecha de inicio del aniversario según la Memoria de actos.
		date: "2027-04-01",
		category: "aniversario",
		title: { es: es.title, en: en.title },
		summary: { es: es.summary, en: en.summary },
		body: { es: es.body, en: en.body },
		image: "dolorosaIllanesPrimeraSalida1952",
		featured: true,
		lxxv: true,
	},
];
