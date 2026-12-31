/*
 * Fecha del pie de foto del tema Rompedor (pie "C · Pieza"): el año, en hueco, encabeza el pie; el día y el
 * mes (o "Hacia", "Antes de"), en rojo debajo. Sale del campo `date` del registro de imágenes o, si no lo
 * tiene, del nombre del archivo: "1952-04-01_…", "1935_…", "1935c_…" (hacia), "1931-1936_…" (intervalo,
 * un año por línea) o un año dentro del nombre ("urna1957", "stabat2026Rostro", "…-antes-1936"). Si el nombre
 * no da el día, se toma del pie cuando dice la fecha completa de ese año ("19 de abril de 1935").
 */
import type { ImageEntry } from "../../data/images";
import type { Locale } from "../../lib/i18n";

export interface PhotoDate {
	years: string[];
	label?: string;
}

const MONTHS: Record<Locale, string[]> = {
	es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
	en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

function parse(name: string, locale: Locale): PhotoDate | undefined {
	let match = name.match(/^(\d{4})-(\d{2})-(\d{2})_/);
	if (match) {
		const day = Number(match[3]);
		const month = MONTHS[locale]?.[Number(match[2]) - 1];
		if (!month) return { years: [match[1]] };
		return { years: [match[1]], label: locale === "en" ? `${day} ${month}` : `${day} de ${month}` };
	}
	match = name.match(/^(\d{4})-(\d{4})_/);
	if (match) return { years: [match[1], match[2]] };
	match = name.match(/^(\d{4})(c?)_/);
	if (match) return { years: [match[1]], label: match[2] ? (locale === "en" ? "Circa" : "Hacia") : undefined };
	match = name.replace(/\.[a-z0-9]+$/i, "").match(/(antes-)?(?<!\d)(1[5-9]\d\d|20\d\d)(?!\d)/);
	if (match) return { years: [match[2]], label: match[1] ? (locale === "en" ? "Before" : "Antes de") : undefined };
	return undefined;
}

/** Día y mes del pie en español ("19 de abril de 1935"), si es del mismo año que la foto. */
function dayFromCaption(caption: string, year: string, locale: Locale): string | undefined {
	const match = caption.match(new RegExp(`(\\d{1,2}) de (${MONTHS.es.join("|")}) de ${year}`, "i"));
	if (!match) return undefined;
	const month = MONTHS[locale][MONTHS.es.indexOf(match[2].toLowerCase())];
	return locale === "en" ? `${Number(match[1])} ${month}` : `${Number(match[1])} de ${month}`;
}

export function photoDate(entry: ImageEntry, locale: Locale): PhotoDate | undefined {
	if (entry.date === false || entry.src.format === "svg") return undefined;
	const date = entry.date
		? parse(`${entry.date}_`, locale)
		: parse(decodeURIComponent(entry.src.src.split("?")[0].split("/").pop() ?? ""), locale);
	if (date && !date.label && date.years.length === 1) date.label = dayFromCaption(entry.caption.es, date.years[0], locale);
	return date;
}
