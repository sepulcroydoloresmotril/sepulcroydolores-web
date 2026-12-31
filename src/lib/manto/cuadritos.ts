/**
 * Los cuadritos del manto (/theme-r/manto). La numeración es la del cartel impreso en cartón pluma: columnas
 * del 1 al 73, de izquierda a derecha, y filas del 1 al 72, de arriba abajo.
 *
 * Un cuadrito se escribe "columna-fila" ("12-5") y una zona, con sus dos esquinas ("12-5:14-7"). Así se guardan
 * en el registro y así viajan entre el navegador y el servidor.
 */
import geometry from "../../data/manto/geometria.json";

/** Donativo por cuadrito suelto, en euros. Las zonas enteras tienen precio cerrado (ver zonas.ts). */
export const PRICE = 10;
export const COLS = geometry.cols;
export const ROWS = geometry.rows;
/** Cuadritos que caen sobre el manto: los únicos que se pueden elegir. */
export const TOTAL = geometry.cells;

export interface Zone {
	col: number;
	row: number;
	lastCol: number;
	lastRow: number;
}

/** Número interno de un cuadrito, para guardarlo en conjuntos. */
export const idOf = (col: number, row: number): number => (row - 1) * COLS + col - 1;
export const colOf = (id: number): number => (id % COLS) + 1;
export const rowOf = (id: number): number => Math.floor(id / COLS) + 1;

/** Primera y última columna con manto en una fila. */
export const spanOf = (row: number): readonly [number, number] => geometry.spans[row - 1] as [number, number];

export function isOnMantle(col: number, row: number): boolean {
	if (!Number.isInteger(col) || !Number.isInteger(row) || row < 1 || row > ROWS) return false;
	const [first, last] = spanOf(row);
	return col >= first && col <= last;
}

/** Cuadritos de una zona que caen sobre el manto. */
export function zoneCells({ col, row, lastCol, lastRow }: Zone): number[] {
	const cells: number[] = [];
	for (let r = Math.max(row, 1); r <= Math.min(lastRow, ROWS); r++) {
		const [first, last] = spanOf(r);
		for (let c = Math.max(col, first); c <= Math.min(lastCol, last); c++) cells.push(idOf(c, r));
	}
	return cells;
}

/** Agrupa cuadritos sueltos en rectángulos, de arriba abajo y de izquierda a derecha. */
export function toZones(cells: Iterable<number>): Zone[] {
	const pending = new Set(cells);
	const zones: Zone[] = [];
	for (const id of [...pending].sort((a, b) => a - b)) {
		if (!pending.has(id)) continue;
		const col = colOf(id);
		const row = rowOf(id);
		let lastCol = col;
		while (lastCol < COLS && pending.has(idOf(lastCol + 1, row))) lastCol++;
		const isFull = (r: number) => {
			for (let c = col; c <= lastCol; c++) if (!pending.has(idOf(c, r))) return false;
			return true;
		};
		let lastRow = row;
		while (lastRow < ROWS && isFull(lastRow + 1)) lastRow++;
		for (let r = row; r <= lastRow; r++) for (let c = col; c <= lastCol; c++) pending.delete(idOf(c, r));
		zones.push({ col, row, lastCol, lastRow });
	}
	return zones;
}

export function formatZone({ col, row, lastCol, lastRow }: Zone): string {
	return col === lastCol && row === lastRow ? `${col}-${row}` : `${col}-${row}:${lastCol}-${lastRow}`;
}

/** Lee "12-5" o "12-5:14-7". Devuelve undefined si no es una zona de la rejilla. */
export function parseZone(text: unknown): Zone | undefined {
	const match = typeof text === "string" ? /^(\d{1,2})-(\d{1,2})(?::(\d{1,2})-(\d{1,2}))?$/.exec(text.trim()) : null;
	if (!match) return undefined;
	const [col, row, lastCol = col, lastRow = row] = match.slice(1).filter((value) => value !== undefined).map(Number);
	const valid = col >= 1 && row >= 1 && lastCol <= COLS && lastRow <= ROWS && col <= lastCol && row <= lastRow;
	return valid ? { col, row, lastCol, lastRow } : undefined;
}

/** Cuadritos de una lista de zonas escritas; las que no se entienden se ignoran. */
export function cellsOf(zones: readonly unknown[]): Set<number> {
	return new Set(zones.flatMap((zone) => {
		const parsed = parseZone(zone);
		return parsed ? zoneCells(parsed) : [];
	}));
}
