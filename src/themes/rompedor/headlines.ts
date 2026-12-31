/**
 * Las dos cabeceras de las páginas interiores.
 *
 * Secciones y sus páginas: titular gigante en dos líneas, la primera en rojo y la segunda rellena de foto,
 * como "La / Cofradía". Los títulos de una sola palabra llevan artículo; los largos se resumen y el título
 * completo se muestra debajo.
 *
 * Páginas de detalle (de tercer nivel en adelante, y los cuatro titulares): una palabra roja en vertical,
 * la foto grande y el texto a su lado, como "Dolores" en la portada.
 */
import type { ImageKey } from "../../data/images";
import type { Locale } from "../../lib/i18n";

type Headline = Record<Locale, [string, string]>;

/** Por ruta española. Las páginas que no están aquí reparten su propio título en dos líneas. */
const headlines: Record<string, Headline> = {
	"/actualidad": { es: ["La", "actualidad"], en: ["News", "and events"] },
	"/actualidad/noticias": { es: ["Las", "noticias"], en: ["The", "news"] },
	"/actualidad/agenda": { es: ["La", "agenda"], en: ["The", "calendar"] },
	"/actualidad/publicaciones": { es: ["Las", "publicaciones"], en: ["The", "publications"] },
	"/actualidad/galeria": { es: ["La", "galería"], en: ["The", "gallery"] },
	"/cofradia/heraldica": { es: ["La", "heráldica"], en: ["The", "heraldry"] },
	"/cofradia/titulos-y-honores": { es: ["Títulos", "y honores"], en: ["Titles", "and honours"] },
	"/cofradia/historia": { es: ["La", "historia"], en: ["The", "history"] },
	"/cofradia/sede-canonica": { es: ["Iglesia", "Mayor"], en: ["Iglesia", "Mayor"] },
	"/titulares": { es: ["Los", "titulares"], en: ["Sacred", "images"] },
	"/cultos": { es: ["Calendario", "de cultos"], en: ["Calendar", "of worship"] },
	"/cultos/tercer-domingo": { es: ["Tercer", "domingo"], en: ["Third", "Sunday"] },
	"/cultos/cuaresma": { es: ["La", "Cuaresma"], en: ["The time", "of Lent"] },
	"/cultos/stabat-mater": { es: ["Stabat", "Mater"], en: ["Stabat", "Mater"] },
	"/cultos/dolores-15-septiembre": { es: ["Dolores", "Gloriosos"], en: ["Glorious", "Sorrows"] },
	"/santo-entierro/procesion-oficial": { es: ["Procesión", "oficial"], en: ["Official", "procession"] },
	"/santo-entierro/carteles": { es: ["Los", "carteles"], en: ["The", "posters"] },
	"/patrimonio": { es: ["El", "patrimonio"], en: ["The", "heritage"] },
	"/obra-social": { es: ["Obra", "Social"], en: ["Charitable", "work"] },
	"/obra-social/becas-ave-maria": { es: ["Becas", "Ave María"], en: ["Ave María", "grants"] },
	"/obra-social/campanas": { es: ["Las", "campañas"], en: ["The", "campaigns"] },
	"/obra-social/colabora": { es: ["Colabora", "con nosotros"], en: ["Support", "us"] },
	"/lxxv-aniversario": { es: ["LXXV", "aniversario"], en: ["75th", "anniversary"] },
	"/lxxv-aniversario/programa": { es: ["Programa", "de actos"], en: ["Programme", "of events"] },
	"/lxxv-aniversario/cultos": { es: ["Cultos", "del LXXV"], en: ["Anniversary", "worship"] },
	"/lxxv-aniversario/salida-extraordinaria": { es: ["Salida", "extraordinaria"], en: ["Extraordinary", "procession"] },
	"/lxxv-aniversario/formacion": { es: ["La", "formación"], en: ["The", "formation"] },
	"/lxxv-aniversario/conferencias": { es: ["Las", "conferencias"], en: ["The", "lectures"] },
	"/lxxv-aniversario/exposicion": { es: ["La", "exposición"], en: ["The", "exhibition"] },
	"/lxxv-aniversario/publicaciones": { es: ["Publicación", "y documental"], en: ["Publication", "and film"] },
	"/contacto": { es: ["Contacto", "y sede"], en: ["Contact", "and address"] },
	"/links": { es: ["Los", "enlaces"], en: ["The", "links"] },
	/* Solo existe en el theme (src/pages/theme-r/manto). */
	"/manto": { es: ["El", "manto"], en: ["The", "mantle"] },
};

/** Subtítulo y dato en rojo (a la derecha) propios del tema, cuando no basta con el título completo de la página. */
const captions: Record<string, Record<Locale, { subtitle: string; meta: string }>> = {
	"/cultos/stabat-mater": {
		es: { subtitle: "Concierto de música sacra", meta: "Viernes de Dolores" },
		en: { subtitle: "Sacred music concert", meta: "Friday of Sorrows" },
	},
};
export const pageCaption = (path: string, locale: Locale) => captions[path]?.[locale];

/** Foto para rellenar la letra en las páginas que no tienen imagen de cabecera. */
const fallbackPhotos: Record<string, ImageKey> = {
	"/cofradia/heraldica": "espigas2026Bacala",
	"/contacto": "iglesiaMayorExterior2025",
	"/patrimonio/literario": "dolores15Perfil",
	"/patrimonio/musical": "stabat2018Concierto",
	"/obra-social": "horaSantaVelas",
	"/obra-social/becas-ave-maria": "retratoBelluga1762",
	"/obra-social/jesus-abandonado": "claustral2026",
	"/obra-social/campanas": "claustral2026Jovenes",
	"/obra-social/colabora": "portadores",
};
export const fallbackPhoto = (path: string): ImageKey => fallbackPhotos[path] ?? "viernesSanto2010";

/** Cabecera de detalle: de tercer nivel en adelante, y los cuatro titulares. Las secciones y sus apartados llevan titular gigante. */
const isDetail = (path: string) => path.split("/").filter(Boolean).length >= 3 || /^\/titulares\/./.test(path);

/** Palabra vertical de cada página de detalle. Noticias y álbumes usan su fecha. */
const words: Record<string, Record<Locale, string>> = {
	"/titulares/santisimo-sacramento": { es: "Sacramento", en: "Sacrament" },
	"/titulares/cristo-yacente": { es: "Sepulcro", en: "Sepulcro" },
	"/titulares/virgen-de-los-dolores": { es: "Dolores", en: "Dolores" },
	"/titulares/maria-santisima-de-la-caridad": { es: "Caridad", en: "Caridad" },
	"/cofradia/historia/herencia-devocional": { es: "Herencia", en: "Heritage" },
	"/cofradia/historia/cardenal-belluga": { es: "Belluga", en: "Belluga" },
	"/cofradia/historia/fundacion": { es: "1931", en: "1931" },
	"/cofradia/historia/actualidad": { es: "1952", en: "1952" },
	"/cofradia/historia/cronologia": { es: "Cronología", en: "Timeline" },
	"/cofradia/historia/aniversarios": { es: "Aniversarios", en: "Anniversaries" },
	"/cofradia/historia/aniversarios/lxxv-cristo-yacente": { es: "LXXV", en: "LXXV" },
	"/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024": { es: "2024", en: "2024" },
	"/cofradia/junta-de-gobierno/hermanos-mayores": { es: "H. Mayores", en: "H. Mayores" },
	"/actualidad/galeria/custodia": { es: "Custodia", en: "Monstrance" },
	"/actualidad/galeria/titulares": { es: "Titulares", en: "Images" },
	"/cofradia/sede-canonica/parroquia": { es: "Parroquia", en: "Parish" },
	"/cofradia/sede-canonica/altar-y-capilla": { es: "Capilla", en: "Chapel" },
	"/cofradia/sede-canonica/antigua-capilla-dolores": { es: "Antigua", en: "Lost" },
	"/patrimonio/artistico/paso-santo-sepulcro": { es: "Urna", en: "Urna" },
	"/patrimonio/artistico/paso-virgen-de-los-dolores": { es: "Palio", en: "Palio" },
	"/patrimonio/artistico/retablos": { es: "Retablos", en: "Altars" },
	"/patrimonio/artistico/ajuar-y-enseres": { es: "Ajuar", en: "Trousseau" },
};

/** Encuadre de la foto de cabecera cuando el general tapa o corta los rostros. */
const focus: Record<string, string> = {
	"/titulares/cristo-yacente": "center 50%",
	"/titulares/virgen-de-los-dolores": "center 37%",
	"/titulares/santisimo-sacramento": "center 30%",
	"/cofradia/historia/cardenal-belluga": "center 42%",
	"/cofradia/historia/aniversarios/lxxv-cristo-yacente": "15% 30%",
	"/actualidad/galeria/viernes-santo": "18% 30%",
	"/actualidad/noticias/viernes-santo-2026": "18% 30%",
	"/cofradia/junta-de-gobierno/hermanos-mayores": "center 18%",
	"/patrimonio/artistico/paso-santo-sepulcro": "20% center",
	"/patrimonio/artistico/paso-virgen-de-los-dolores": "center 38%",
	"/actualidad/galeria/cuaresma-2026": "center top",
	"/actualidad/galeria/custodia": "center 15%",
	"/actualidad/galeria/restauracion-2009": "center bottom",
	"/actualidad/noticias/presentacion-lxxv-aniversario": "center 40%",
	"/actualidad/noticias/procesion-caridad-2026": "center bottom",
	"/actualidad/noticias/viernes-santo-2025": "center 42%",
	"/actualidad/galeria/titulares": "center 44%",
	"/actualidad/noticias": "center 12%",
};
/** Páginas de detalle en espejo: palabra roja y título a la derecha, cuando a la izquierda taparían lo importante de la foto. */
const mirrored = new Set([
	"/cofradia/historia/fundacion",
	"/cofradia/historia/aniversarios/lxxv-cristo-yacente",
	"/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024",
	"/patrimonio/artistico/paso-santo-sepulcro",
	"/cofradia/sede-canonica/altar-y-capilla",
	"/cofradia/junta-de-gobierno/hermanos-mayores",
	"/actualidad/galeria/viernes-santo",
	"/actualidad/noticias/viernes-santo-2026",
]);
export const isMirrored = (path: string): boolean => mirrored.has(path);

export const photoFocus = (path: string): string | undefined => focus[path];

/** "14 de junio de 2026 · Cultos" se queda en "14 jun"; "1935-1985 · 12 fotografías", en "1935-1985". */
function dateWord(meta: string): string | undefined {
	const day = meta.match(/^(\d{1,2}) (?:de )?(\p{L}{3})\p{L}* (?:de )?\d{4}/u);
	if (day) return `${day[1]} ${day[2]}`;
	return meta.match(/^\d{4}(?:\s*[-–]\s*\d{4})?/)?.[0];
}

/** Palabra vertical si la página lleva cabecera de detalle; undefined si lleva titular gigante. */
export function detailWord(path: string, locale: Locale, meta = ""): string | undefined {
	if (!isDetail(path)) return undefined;
	return words[path]?.[locale] ?? dateWord(meta) ?? (locale === "en" ? "Photos" : "Fotos");
}

/** Líneas gigantes de una página, o undefined si basta con repartir su título. */
export const pageHeadline = (path: string, locale: Locale): string[] | undefined => headlines[path]?.[locale];
