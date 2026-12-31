/**
 * Capítulos de una página interior: cada apartado, con las fotos que lo siguen, va sobre un fondo
 * distinto del anterior. Aquí solo se marcan los bloques del cuerpo; los colores están en rompedor.css.
 *
 * - data-tone="alt": segundo tono. Sin marca, el fondo de la página.
 * - data-end: último bloque del capítulo, que cierra con más aire.
 */

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const TOKEN = /<!--[\s\S]*?-->|<(script|style|template)\b[\s\S]*?<\/\1>|<(\/?)([a-z][\w:-]*)(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/gi;

interface Block {
	/** Posición donde termina el nombre de la etiqueta: ahí se insertan los atributos. */
	insertAt: number;
	opening: string;
	/** Contiene un título de apartado: abre capítulo. Las galerías y fotos sueltas siguen en el anterior. */
	titled: boolean;
}

/** Elementos de primer nivel del HTML, en orden. */
function topLevelBlocks(html: string): Block[] {
	const blocks: Block[] = [];
	let depth = 0;
	for (const match of html.matchAll(TOKEN)) {
		const [opening, raw, slash, name, selfClosing] = match;
		if (raw || !name) continue;
		const tag = name.toLowerCase();
		if (slash) {
			depth--;
			continue;
		}
		if (depth === 0) blocks.push({ insertAt: match.index + 1 + name.length, opening, titled: false });
		if (!selfClosing && !VOID.has(tag)) depth++;
	}
	blocks.forEach((block, index) => {
		block.titled = /<h[23][\s>]/.test(html.slice(block.insertAt, blocks[index + 1]?.insertAt));
	});
	return blocks;
}

export interface Chapters {
	html: string;
	/** true si lo que venga después del cuerpo debe ir en el segundo tono para distinguirse. */
	nextIsAlt: boolean;
}

export function toneChapters(html: string): Chapters {
	const blocks = topLevelBlocks(html);
	// "Siete ejes" usa las filas del panel, pero no invierte el fondo: cuenta como un capítulo más.
	const isPanel = (block: Block) => /\br-panel\b/.test(block.opening) && !/\br-axes\b/.test(block.opening);

	// La cabecera va sobre el fondo de la página: el primer capítulo, sobre el segundo tono.
	let alt = false;
	const marks = blocks.map((block, index) => {
		if (isPanel(block)) alt = false;
		else if (block.titled) alt = index > 0 && isPanel(blocks[index - 1]) ? false : !alt;
		const next = blocks[index + 1];
		const attributes = [alt && !isPanel(block) ? ' data-tone="alt"' : "", !next || next.titled ? " data-end" : ""].join("");
		return { at: block.insertAt, attributes };
	});

	let result = "";
	let position = 0;
	for (const { at, attributes } of marks) {
		result += html.slice(position, at) + attributes;
		position = at;
	}
	return { html: result + html.slice(position), nextIsAlt: !alt };
}
