/** Textos de la página del manto. Los usan la página (Manto.astro) y el visor (viewer.ts). */
import type { Locale } from "../../../lib/i18n";

/** "20-24", sin que se parta en dos líneas. */
const range = (first: number, last: number) => (first === last ? `${first}` : `${first}\u2060-\u2060${last}`);

const es = {
	title: "El manto de Nuestra Señora de los Dolores",
	metaTitle: "El manto de Nuestra Señora de los Dolores",
	description: "Ayuda a bordar el nuevo manto de salida de Nuestra Señora de los Dolores: elige tus cuadritos en el diseño de Álvaro Abril Vela.",
	keywords: "manto, Virgen de los Dolores, Motril, donativo, bordado, Álvaro Abril Vela",
	crumb: "El manto",
	lead: "Ayúdanos a terminar su manto de salida. Elige en el diseño los cuadritos que quieras donar.",
	price: (amount: string) => `${amount} el cuadrito`,
	photoAlt: "Detalle del diseño del manto de Nuestra Señora de los Dolores",

	gridTitle: "Elige tus cuadritos",
	helpArea: "Pulsa un cuadrito o arrastra para marcar una zona. Acércate con los botones o con Ctrl y la rueda.",
	helpMove: "Arrastra para mover el manto. Pulsa un cuadrito para elegirlo.",
	helpTouch: "Toca el manto para acercarte y después toca los cuadritos que quieras.",
	helpTouchArea: "Arrastra el dedo sobre el manto para marcar una zona.",
	helpKeys: "Con el teclado: flechas para moverte, Intro para elegir, Mayúsculas y flechas para marcar una zona, más y menos para acercar y alejar, y 0 para ver el manto entero.",
	viewerLabel: "Rejilla del manto, de 73 columnas y 72 filas",
	noScript: "Para elegir cuadritos hace falta activar JavaScript en el navegador.",

	tools: "Qué hace el dedo o el ratón al arrastrar",
	area: "Marcar zona",
	move: "Mover",
	zoomIn: "Acercar",
	zoomOut: "Alejar",
	fit: "Ver el manto entero",

	free: "Libre",
	mine: "Tu selección",
	taken: "Ya donado",
	outside: "Fuera del manto",
	cell: (col: number, row: number) => `Columna ${col}, fila ${row}`,
	zone: (col: number, lastCol: number, row: number, lastRow: number) =>
		`${col === lastCol ? "Columna" : "Columnas"} ${range(col, lastCol)}, ${row === lastRow ? "fila" : "filas"}\u00a0${range(row, lastRow)}`,
	count: (cells: number) => (cells === 1 ? "1 cuadrito" : `${cells} cuadritos`),
	presetGroup: { whole: "Zonas enteras", rafagas: "Ráfagas", medallions: "Medallones" },
	preset: {
		"vistas-izquierda": "Vistas izquierdas",
		sobretoca: "Sobretoca",
		"vistas-derecha": "Vistas derechas",
		"rafaga-izquierda": "Ráfaga izquierda",
		"rafaga-central": "Ráfaga central",
		"rafaga-derecha": "Ráfaga derecha",
	} as Record<string, string>,
	medallion: (n: number) => `Medallón ${n}`,
	alreadyTaken: (cells: number) => (cells === 1 ? "1 ya donado" : `${cells} ya donados`),
	selected: "Tu selección",
	none: "Aún no has elegido ningún cuadrito.",
	remove: "Quitar",
	show: "Ver en el manto",
	clear: "Borrar selección",
	reserve: (cells: number): string => (cells === 1 ? "Apartar cuadrito" : "Apartar cuadritos"),
	sending: "Apartando…",
	done: (cells: number, ref: string) => `${cells === 1 ? "Tu cuadrito queda apartado" : "Tus cuadritos quedan apartados"} con la referencia ${ref}. Gracias.`,
	lost: (cells: number) => (cells === 1 ? "Un cuadrito de tu selección ya tiene dueño y lo hemos quitado." : `${cells} cuadritos de tu selección ya tienen dueño y los hemos quitado.`),
	closed: "El donativo en línea aún no está abierto.",
	failed: "No se han podido apartar. Comprueba la conexión y vuelve a intentarlo.",

	designTitle: "El diseño",
	design: [
		"Álvaro Abril Vela firma el diseño en 2025. Sigue el estilo del techo de palio que la Virgen estrenó en 2023, de inspiración mudéjar y obra del mismo autor.",
		"El manto se organiza en siete calles, por los siete dolores de María, con catorce motivos en alusión a las estaciones del vía crucis.",
	],

	rankingTitle: "Ranking de donaciones",
	rankingEmpty: "Aún no hay donativos.",
	rankingRest: (donations: number) => `Ver las otras ${donations} donaciones`,
	anonymous: "Anónimo",
};

const en: typeof es = {
	title: "The mantle of Nuestra Señora de los Dolores",
	metaTitle: "The mantle of Nuestra Señora de los Dolores",
	description: "Help embroider the new processional mantle of Nuestra Señora de los Dolores: choose your squares on the design by Álvaro Abril Vela.",
	keywords: "mantle, Our Lady of Sorrows, Motril, donation, embroidery, Álvaro Abril Vela",
	crumb: "The mantle",
	lead: "Help us finish her processional mantle. Choose the squares you would like to donate on the design.",
	price: (amount) => `${amount} per square`,
	photoAlt: "Detail of the design for the mantle of Nuestra Señora de los Dolores",

	gridTitle: "Choose your squares",
	helpArea: "Click a square or drag to mark an area. Zoom in with the buttons or with Ctrl and the wheel.",
	helpMove: "Drag to move the mantle. Click a square to choose it.",
	helpTouch: "Tap the mantle to zoom in, then tap the squares you want.",
	helpTouchArea: "Drag your finger over the mantle to mark an area.",
	helpKeys: "With the keyboard: arrows to move, Enter to choose, Shift and arrows to mark an area, plus and minus to zoom, and 0 to see the whole mantle.",
	viewerLabel: "Grid of the mantle, 73 columns by 72 rows",
	noScript: "Choosing squares requires JavaScript to be enabled in your browser.",

	tools: "What dragging does",
	area: "Mark area",
	move: "Move",
	zoomIn: "Zoom in",
	zoomOut: "Zoom out",
	fit: "See the whole mantle",

	free: "Free",
	mine: "Your selection",
	taken: "Already donated",
	outside: "Outside the mantle",
	cell: (col, row) => `Column ${col}, row ${row}`,
	zone: (col, lastCol, row, lastRow) =>
		`${col === lastCol ? "Column" : "Columns"} ${range(col, lastCol)}, ${row === lastRow ? "row" : "rows"}\u00a0${range(row, lastRow)}`,
	count: (cells) => (cells === 1 ? "1 square" : `${cells} squares`),
	presetGroup: { whole: "Whole areas", rafagas: "Ráfagas", medallions: "Medallions" },
	preset: {
		"vistas-izquierda": "Left front border",
		sobretoca: "Sobretoca",
		"vistas-derecha": "Right front border",
		"rafaga-izquierda": "Left ráfaga",
		"rafaga-central": "Central ráfaga",
		"rafaga-derecha": "Right ráfaga",
	},
	medallion: (n) => `Medallion ${n}`,
	alreadyTaken: (cells) => (cells === 1 ? "1 already donated" : `${cells} already donated`),
	selected: "Your selection",
	none: "You have not chosen any squares yet.",
	remove: "Remove",
	show: "Show on the mantle",
	clear: "Clear selection",
	reserve: (cells) => (cells === 1 ? "Reserve square" : "Reserve squares"),
	sending: "Reserving…",
	done: (cells, ref) => `${cells === 1 ? "Your square is" : "Your squares are"} reserved under reference ${ref}. Thank you.`,
	lost: (cells) => (cells === 1 ? "One square in your selection has already been taken, so we have removed it." : `${cells} squares in your selection have already been taken, so we have removed them.`),
	closed: "Online donations are not open yet.",
	failed: "We could not reserve them. Check your connection and try again.",

	designTitle: "The design",
	design: [
		"Álvaro Abril Vela signed the design in 2025. It follows the style of the canopy roof first used for the Virgin in 2023, of Mudéjar inspiration and by the same author.",
		"The mantle is arranged in seven sections, for the seven sorrows of Mary, with fourteen motifs alluding to the Stations of the Cross.",
	],

	rankingTitle: "Donation ranking",
	rankingEmpty: "There are no donations yet.",
	rankingRest: (donations) => `See the other ${donations} donations`,
	anonymous: "Anonymous",
};

export const mantoTexts = { es, en } satisfies Record<Locale, typeof es>;

/** "10 €" en español, "€10" en inglés. */
export const euros = (amount: number, locale: Locale): string =>
	new Intl.NumberFormat(locale === "en" ? "en-GB" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);

/** Nombre de una zona predefinida. Los medallones se numeran del 1 al 7 a la izquierda y del 8 al 14 a la derecha. */
export function presetName(id: string, locale: Locale): string {
	const t = mantoTexts[locale];
	return id.startsWith("medallon-") ? t.medallion(Number(id.slice(9))) : t.preset[id];
}
