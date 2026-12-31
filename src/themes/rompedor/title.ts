/**
 * Composición del titular gigante de cada página y de los títulos de apartado.
 *
 * El cuerpo de letra se calcula con la línea más larga, para que llene el ancho sin desbordar:
 * `--d` (escritorio) y `--m` (móvil) son vw.
 */

/** Anchos de Big Shoulders Display 900, en em, medidos en la propia tipografía. El resto ronda 0,49. */
const WIDTHS: Record<string, number> = {
	I: 0.23, "1": 0.275, " ": 0.2, "-": 0.36, "–": 0.5, "\u2060": 0,
	E: 0.41, F: 0.41, L: 0.41, T: 0.42, Z: 0.42, N: 0.545, M: 0.745, W: 0.8,
};
/** Hueco que cada letra trae a su izquierda, en em. El resto ronda 0,04. */
const BEARINGS: Record<string, number> = {
	T: 0.006, Y: 0.007, A: 0.01, V: 0.01, X: 0.011, J: 0.017, W: 0.017, Z: 0.018, "7": 0.02, S: 0.025,
	"1": 0.03, "3": 0.03, "4": 0.03, U: 0.031, "9": 0.033, C: 0.035, G: 0.035, O: 0.035, Q: 0.035,
};
/** Mayúsculas sin tilde: no cambia ni el ancho ni el hueco. */
const plainCaps = (text: string) => text.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Ancho aproximado de un texto en mayúsculas, en em. */
export const emWidth = (text: string) => [...plainCaps(text)].reduce((sum, letter) => sum + (WIDTHS[letter] ?? 0.495), 0);

/** Retira el hueco de la primera letra para que se alinee con el margen, el escudo y las migas. */
export const opticalInset = (text: string) => `--inset: ${BEARINGS[plainCaps(text)[0]] ?? 0.04}`;

/** Los intervalos de años ("1931-1952") no se parten en dos líneas. */
export const keepRanges = (text: string) => text.replace(/(\d)([-–])(?=\d)/g, "$1\u2060$2\u2060");

/** Une las palabras cortas (de, del, la, y…) con la siguiente, para que no queden sueltas al final de línea. */
export const keepShortWords = (text: string) => text.replace(/(^|\s)(de|del|la|el|los|las|y|e|a|al|en|of|the|and|in)\s+/gi, "$1$2\u00a0");

/** Marca los títulos de apartado largos, que en la columna estrecha necesitan menos cuerpo. */
export function markLongHeadings(html: string): string {
	return html.replace(/<h([23])((?:\s[^>]*)?)>([\s\S]*?)<\/h\1>/g, (match, level: string, attributes: string, inner: string) => {
		const text = inner.replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "-").trim();
		const long = text.length > 26 || Math.max(...text.split(/\s+/).map((word) => word.length)) > 8;
		return long ? `<h${level}${attributes} data-long>${keepRanges(inner)}</h${level}>` : match;
	});
}

export interface GiantTitle {
	lines: string[];
	style: string;
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Reparte el título en dos líneas lo más igualadas posible; una sola palabra se queda en una. */
function splitTitle(title: string): string[] {
	const words = title.split(/\s+/);
	if (words.length < 2) return words;
	const options = words.slice(1).map((_, index) => [words.slice(0, index + 1).join(" "), words.slice(index + 1).join(" ")]);
	const longest = (lines: string[]) => Math.max(...lines.map((line) => line.length));
	return options.reduce((best, option) => (longest(option) <= longest(best) ? option : best));
}

export function composeTitle(title: string, headline?: string[]): GiantTitle {
	const lines = headline ?? splitTitle(title.trim());
	const widest = Math.max(...lines.map(emWidth));
	return {
		lines: lines.map(keepRanges),
		style: `--d: ${round(Math.min(22, 95 / widest))}; --m: ${round(Math.min(30, 89 / widest))}`,
	};
}

const plainWords = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/**
 * Separa lo que el título completo repite del titular gigante, para no mostrarlo dos veces:
 * "LXXV / aniversario" y "LXXV Aniversario de la bendición…" dan ["LXXV Aniversario ", "de la bendición…"].
 */
export function splitRepeated(title: string, lines: string[]): [repeated: string, rest: string] {
	const giant = plainWords(lines.join(" ").replace(/\u2060/g, "")).filter((word, index) => index > 0 || !/^(?:la|el|los|las|the)$/.test(word));
	const words = title.split(/(?<=\s)/);
	const start = plainWords(words.slice(0, giant.length).join(""));
	const isRepeated = words.length > giant.length && giant.every((word, index) => start[index] === word);
	return isRepeated ? [words.slice(0, giant.length).join(""), words.slice(giant.length).join("")] : ["", title];
}
