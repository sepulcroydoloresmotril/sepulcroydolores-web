import type { AgendaEvent } from "./types";

const misaTercerDomingo = (date: string): AgendaEvent => ({
	id: `misa-hermandad-${date}`,
	date,
	title: { es: "Misa de hermandad del tercer domingo", en: "Fraternity Mass of the third Sunday" },
	place: { es: "Iglesia Mayor de la Encarnación", en: "Iglesia Mayor de la Encarnación" },
	category: "culto",
	href: "/cultos/tercer-domingo",
});

/** Eventos generales de la cofradía (siempre visibles). Sin horas: se añadirán cuando estén confirmadas. */
export const generalEvents: AgendaEvent[] = [
	// Terceros domingos. En julio y agosto no hay misa de hermandad.
	...[
		"2026-12-20",
		"2027-01-17",
		"2027-02-21",
		"2027-03-21",
		"2027-04-18",
		"2027-05-16",
		"2027-06-20",
		"2027-09-19",
		"2027-10-17",
		"2027-11-21",
		"2027-12-19",
		"2028-01-16",
		"2028-02-20",
		"2028-03-19",
	].map(misaTercerDomingo),
	{
		id: "stabat-mater-2027",
		date: "2027-03-19",
		title: { es: "Stabat Mater del Viernes de Dolores (XXIV edición)", en: "Stabat Mater of Friday of Sorrows (24th edition)" },
		description: {
			es: "Culto heredado de las fundaciones del cardenal Belluga y recuperado en 2004.",
			en: "A service inherited from Cardinal Belluga's foundations and revived in 2004.",
		},
		category: "culto",
		href: "/cultos/stabat-mater",
	},
	{
		id: "santo-entierro-2027",
		date: "2027-03-26",
		title: { es: "Santo Entierro, Viernes Santo", en: "Santo Entierro (Holy Burial procession), Good Friday" },
		category: "acto",
		href: "/santo-entierro",
	},
	{
		id: "dolores-15-septiembre-2027",
		date: "2027-09-15",
		title: { es: "Festividad de los Dolores Gloriosos de la Virgen María", en: "Feast of the Glorious Sorrows of the Virgin Mary" },
		description: { es: "Solemnes cultos y besamanos a Nuestra Señora de los Dolores.", en: "Solemn worship and besamanos of Nuestra Señora de los Dolores." },
		category: "culto",
		href: "/cultos/dolores-15-septiembre",
	},
];
