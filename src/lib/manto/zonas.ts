/**
 * Zonas predefinidas del manto: los motivos del bordado que se pueden elegir enteros.
 *
 * Están dibujadas a mano sobre la rejilla, con bordes rectos: cada una es una lista de rectángulos escritos como
 * en cuadritos.ts. El manto es simétrico, así que las de la derecha son el reflejo de las de la izquierda. Un
 * cuadrito está como mucho en una zona y los importes no se pisan. El encaje, las guirnaldas de los lados y el
 * terciopelo liso no son zonas: esos cuadritos se eligen sueltos.
 */
import { COLS, PRICE, cellsOf, colOf, idOf, rowOf } from "./cuadritos";

export type PresetId = string;

const LEFT = {
	vistas: ["3-3:23-9", "3-10:11-12"],
	rafaga: [
		"23-15:27-16", "21-17:28-18", "18-19:28-19", "15-20:28-22", "13-23:26-25", "11-26:26-29", "11-30:24-32",
		"13-33:22-34", "14-35:20-37", "15-38:20-38", "16-39:20-41", "17-42:19-43",
	],
};
const CENTRE = {
	sobretoca: [
		"24-3:50-9", "25-10:49-11", "26-12:48-13", "27-14:47-14", "28-15:46-16", "29-17:45-17", "30-18:44-18", "31-19:43-19",
		"32-20:42-20", "33-21:41-21", "34-22:40-22", "35-23:39-23", "36-24:38-24", "37-25",
	],
	/** Con el motivo de la punta del manto. */
	rafaga: [
		"36-26:38-26", "35-27:39-27", "34-28:40-29", "33-30:41-34", "30-35:44-49", "28-50:46-60", "29-61:45-61", "30-62:44-62",
		"31-63:43-63", "32-64:42-65", "33-66:41-66", "34-67:40-67", "35-68:39-68", "36-69:38-69",
	],
};
/** Del 1 al 7, los de la izquierda, de menor a mayor; del 8 al 14, su reflejo. */
const MEDALLIONS = ["20-10:23-14", "29-22:32-27", "14-13:18-17", "27-29:31-34", "8-16:13-20", "24-36:29-42", "21-44:27-50"];

/** Precio cerrado de cada zona entera, en euros. Los dos lados valen lo mismo. */
const PRICES = { vistas: 1650, sobretoca: 3750, rafagaLateral: 2750, rafagaCentral: 5500 };
/** Medallones del 1 al 7, según sus cuadritos. */
const MEDALLION_PRICES = [175, 200, 225, 275, 275, 375, 450];

const mirror = (cells: Set<number>) => new Set([...cells].map((id) => idOf(COLS + 1 - colOf(id), rowOf(id))));
const medallions = MEDALLIONS.map((zone) => cellsOf([zone]));

/** Apartados del panel. En cada fila, izquierda, centro y derecha, como en el manto. */
const GROUPS = {
	whole: [
		["vistas-izquierda", cellsOf(LEFT.vistas)],
		["sobretoca", cellsOf(CENTRE.sobretoca)],
		["vistas-derecha", mirror(cellsOf(LEFT.vistas))],
	],
	rafagas: [
		["rafaga-izquierda", cellsOf(LEFT.rafaga)],
		["rafaga-central", cellsOf(CENTRE.rafaga)],
		["rafaga-derecha", mirror(cellsOf(LEFT.rafaga))],
	],
	medallions: [...medallions, ...medallions.map(mirror)].map((cells, index): [PresetId, Set<number>] => [`medallon-${index + 1}`, cells]),
} satisfies Record<string, [PresetId, Set<number>][]>;

export type PresetGroup = keyof typeof GROUPS;
export const PRESET_GROUPS = Object.entries(GROUPS).map(([group, presets]) => ({ group: group as PresetGroup, ids: presets.map(([id]) => id as PresetId) }));
export const PRESETS: ReadonlyMap<PresetId, ReadonlySet<number>> = new Map(Object.values(GROUPS).flat() as [PresetId, Set<number>][]);

const priceOf: ReadonlyMap<PresetId, number> = new Map([
	["vistas-izquierda", PRICES.vistas],
	["sobretoca", PRICES.sobretoca],
	["vistas-derecha", PRICES.vistas],
	["rafaga-izquierda", PRICES.rafagaLateral],
	["rafaga-central", PRICES.rafagaCentral],
	["rafaga-derecha", PRICES.rafagaLateral],
	...[...MEDALLION_PRICES, ...MEDALLION_PRICES].map((price, index): [PresetId, number] => [`medallon-${index + 1}`, price]),
]);

export interface PresetOffer {
	id: PresetId;
	/** Cuadritos de la zona que aún no tienen dueño. */
	free: number[];
	/** Lo que cuesta llevárselos todos, en euros. */
	amount: number;
}

/**
 * Lo que queda por donar de una zona y su precio. Los cuadritos con dueño se descuentan en proporción, y el
 * resultado se redondea a decenas: con la zona intacta es el precio cerrado.
 */
export function offerOf(id: PresetId, taken: ReadonlySet<number>): PresetOffer {
	const cells = PRESETS.get(id)!;
	const price = priceOf.get(id)!;
	const free = [...cells].filter((cell) => !taken.has(cell));
	return { id, free, amount: free.length === cells.size ? price : Math.round((price * free.length) / cells.size / 10) * 10 };
}

/**
 * Importe de una selección: precio cerrado por cada zona de la que se lleva todo lo que queda libre y PRICE por
 * cada cuadrito suelto. Lo usan el visor, para enseñarlo, y el registro, para guardarlo.
 */
export function quote(chosen: ReadonlySet<number>, taken: ReadonlySet<number>): { offers: PresetOffer[]; rest: Set<number>; amount: number } {
	const rest = new Set(chosen);
	const offers = [...PRESETS.keys()].map((id) => offerOf(id, taken)).filter(({ free }) => free.length > 0 && free.every((cell) => chosen.has(cell)));
	for (const { free } of offers) for (const cell of free) rest.delete(cell);
	return { offers, rest, amount: offers.reduce((sum, { amount }) => sum + amount, rest.size * PRICE) };
}

const owners = new Map([...PRESETS].flatMap(([id, cells]) => [...cells].map((cell) => [cell, id] as const)));
/** Zona a la que pertenece un cuadrito, si está en alguna. */
export const presetOf = (cell: number): PresetId | undefined => owners.get(cell);
