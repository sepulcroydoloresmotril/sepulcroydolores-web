import { filterLxxv } from "../lib/lxxv";
import type { ImageKey } from "./images";
import type { Localized } from "./types";

export interface Album {
	id: string;
	title: Localized;
	/** Año o fecha ISO. */
	date: string;
	description?: Localized;
	cover?: ImageKey;
	/** Claves del registro de imágenes incluidas en el álbum. */
	images: ImageKey[];
	/** Enlace a vídeo u álbum externo, si existe. */
	externalUrl?: string;
	lxxv?: boolean;
}

export const albums: Album[] = [
	{
		id: "titulares",
		title: { es: "Nuestros titulares", en: "Our titular images" },
		date: "",
		description: {
			es: "El Cristo Yacente de Domingo Sánchez Mesa y Nuestra Señora de los Dolores de Antonio Illanes.",
			en: "The Cristo Yacente by Domingo Sánchez Mesa and Nuestra Señora de los Dolores by Antonio Illanes.",
		},
		cover: "yacenteEstudio1",
		images: ["yacenteEstudio1", "yacenteEstudio2", "yacenteEstudio3", "yacenteEstudio4", "doloresEstudio1", "doloresEstudio2", "doloresEstudio3", "doloresEstudio4", "doloresSalida"],
	},
	{
		id: "espigas-2026",
		title: { es: "Procesión de las Espigas, 2026", en: "Procession of the Ears of Wheat, 2026" },
		date: "2026-06-14",
		description: {
			es: "La \"bacalá\" de la cofradía en la procesión de las Espigas, que bendice los campos de Motril desde lo alto de la ciudad.",
			en: "The brotherhood's \"bacalá\" in the procession of the Ears of Wheat, which blesses the fields of Motril from the top of the town.",
		},
		cover: "espigas2026Bacala",
		images: ["espigas2026Adoracion", "espigas2026Salida", "espigas2026Bacala", "espigas2026Ermita", "espigas2026Custodia", "espigas2026Regreso"],
	},
	{
		id: "corpus-2026",
		title: { es: "Corpus Christi, 2026", en: "Corpus Christi, 2026" },
		date: "2026-06-07",
		description: {
			es: "El altar de la cofradía, Hermandad Sacramental de la Iglesia Mayor, en el recorrido de la procesión del Corpus Christi.",
			en: "The altar of the brotherhood, Sacramental Brotherhood of the Iglesia Mayor, on the route of the Corpus Christi procession.",
		},
		cover: "altarCorpus2026",
		images: ["altarCorpus2026", "altarCorpus2026Noche", "altarCorpus2026Detalle"],
	},
	{
		id: "stabat-mater-2026",
		title: { es: "Stabat Mater, 2026", en: "Stabat Mater, 2026" },
		date: "2026-03-27",
		description: {
			es: "El Stabat Mater de Pergolesi en el Viernes de Dolores, con Odysée Spain en la Iglesia Mayor.",
			en: "Pergolesi's Stabat Mater on the Friday of Sorrows, with Odysée Spain in the Iglesia Mayor.",
		},
		cover: "stabat2026Nave",
		images: ["stabat2026Cartel", "stabat2026Rostro", "stabat2026Nave", "stabat2026Andas", "stabat2026Odysee"],
	},
	{
		id: "cuaresma-2026",
		title: { es: "Triduo cuaresmal y vía crucis, 2026", en: "Lenten triduum and Way of the Cross, 2026" },
		date: "2026-03-13",
		description: {
			es: "El altar del triduo, el vía crucis del Cristo por las calles del centro y la presentación del cartel de 2026.",
			en: "The triduum altar, the Way of the Cross of Christ through the streets of the centre and the presentation of the 2026 poster.",
		},
		cover: "triduo2026",
		images: ["triduo2026", "triduo2026Altar", "triduo2026Cristo", "triduo2026Cenital", "viaCrucis2026Salida", "viaCrucis2026", "viaCrucis2026Calle", "viaCrucis2026Detalle", "viaCrucis2026Acolitos", "cartel2026Presentacion", "cartel2026"],
	},
	{
		id: "caridad-2026",
		title: { es: "María Santísima de la Caridad, 2026", en: "María Santísima de la Caridad, 2026" },
		date: "2026-03-21",
		description: {
			es: "La titular del Grupo Joven en su altar y en la procesión del 21 de marzo de 2026.",
			en: "The Youth Group's titular image on her altar and in the procession of 21 March 2026.",
		},
		cover: "caridadRostro",
		images: ["caridadRostro", "caridadBusto", "caridadPerfil", "caridadAltar", "caridadProcesion2026"],
	},
	{
		id: "custodia",
		title: { es: "La custodia de la Iglesia Mayor", en: "The monstrance of the Iglesia Mayor" },
		date: "",
		description: {
			es: "La custodia del Corpus Christi, centro del culto de la Hermandad Sacramental.",
			en: "The Corpus Christi monstrance, centre of the Sacramental Brotherhood's worship.",
		},
		cover: "custodiaEstudio",
		images: ["custodiaEstudio", "custodiaDetalle", "corpusMisa", "corpusEntrada", "corpusEntradaDetalle", "custodiaTrono", "custodiaAdoracion", "corpus2019", "altarCorpus2026", "altarCorpus2026Noche", "altarCorpus2026Detalle"],
	},
	{
		id: "viernes-santo",
		title: { es: "El Santo Entierro", en: "The Santo Entierro" },
		date: "2010-2026",
		description: {
			es: "La procesión oficial de Motril en los últimos años.",
			en: "Motril's official procession in recent years.",
		},
		cover: "urnaNoche",
		images: ["urnaNoche", "urnaDetalle", "urnaPlata", "palioPuerta", "palioNoche", "pasosInterior", "portadores", "alzada2010", "viernesSanto2010"],
	},
	{
		id: "archivo-1935-1985",
		title: { es: "La cofradía, de 1935 a 1985", en: "The brotherhood, 1935-1985" },
		date: "1935-1985",
		description: {
			es: "Fotografías del archivo de la cofradía: primeras salidas, hermanos, escolta romana y procesiones de posguerra.",
			en: "Photographs from the brotherhood's archive: first processions, brothers, Roman escort and post-war processions.",
		},
		cover: "salidaVirgen1935",
		images: ["perezReina", "salidaVirgen1935", "salidaCristo1935", "grupo1948", "escoltaRomana1950", "urna1957", "grupo1958", "trono1959", "guardiaCivil1959", "escarapela1980", "viernesSanto1982", "corpus1985", "dolores1985"],
	},
	{
		id: "restauracion-2009",
		title: { es: "Restauración del Cristo Yacente", en: "Restoration of the Cristo Yacente" },
		date: "2008-2009",
		description: {
			es: "Trabajos de José Joaquín Fijo León y Almudena Fernández García en Sevilla y radiografías de la talla.",
			en: "Work by José Joaquín Fijo León and Almudena Fernández García in Seville, and X-rays of the carving.",
		},
		cover: "yacenteRestauracion05",
		images: ["yacenteRestauracion01", "yacenteRestauracion02", "yacenteRestauracion03", "yacenteRestauracion05", "yacenteRestauracion07", "yacenteRestaurado2009", "yacenteRx1", "yacenteRx2", "yacenteRx3"],
	},
	{
		id: "capilla-2005",
		title: { es: "La capilla del Cristo", en: "The Christ's chapel" },
		date: "2005-2010",
		description: {
			es: "Boceto, montaje y bendición del retablo de mármol de la capilla del Santo Sepulcro, el 17 de junio de 2005, y placa homenaje a los fundadores, de 2010.",
			en: "Sketch, assembly and blessing of the marble altarpiece of the Santo Sepulcro's chapel, 17 June 2005, and the 2010 plaque in honour of the founders.",
		},
		cover: "capilla2005",
		images: ["bocetoCapilla", "obraCapilla", "capilla2005", "placa2010"],
	},
	{
		id: "conferencias-2024",
		title: { es: "Ciclo de conferencias 2024", en: "2024 lecture cycle" },
		date: "2024",
		description: {
			es: "Conferencias del LXXV aniversario de Nuestro Padre Jesús en su Santo Sepulcro en el Palacio Ruiz de Castro.",
			en: "Lectures for the 75th anniversary of Nuestro Padre Jesús en su Santo Sepulcro at the Palacio Ruiz de Castro.",
		},
		cover: "charla2024a",
		images: ["charla2024a", "charla2024b"],
	},
	{
		id: "archivo-historico",
		title: { es: "Archivo histórico", en: "Historical archive" },
		date: "1935-2006",
		description: {
			es: "Fotografías del registro de la cofradía sobre las salidas procesionales del Santo Entierro, de 1935 a 2006.",
			en: "Photographs from the confraternity's records of the Santo Entierro processions, from 1935 to 2006.",
		},
		cover: "pasoVirgen2006",
		images: [
			"salidaProcesional1935",
			"pasoVirgen1935",
			"primeraSalidaYacente1948",
			"primeraSalidaDolorosa1952",
			"pasoVirgen1957",
			"pasoSepulcro1959",
			"pasoVirgen1982",
			"pasoSepulcroUrna1983",
			"pasoSepulcro2006",
			"pasoVirgen2006",
		],
	},
];

/** Álbumes visibles (respeta SHOW_LXXV_ANIVERSARIO), en el orden en que se declaran. */
export function getAlbums(): Album[] {
	return filterLxxv(albums);
}

export function getAlbum(id: string): Album | undefined {
	return getAlbums().find((album) => album.id === id);
}

/** Fecha legible del álbum: las ISO completas (AAAA-MM-DD) se escriben en largo; años y rangos, tal cual. */
export function formatAlbumDate(date: string, locale: "es" | "en"): string {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
	return new Date(date).toLocaleDateString(locale === "en" ? "en-GB" : "es-ES", { dateStyle: "long", timeZone: "UTC" });
}
