/**
 * Registro de los cuadritos del manto: qué se ha llevado cada donativo. Solo se usa en el servidor.
 *
 * De momento se guarda en un archivo del ordenador (.temp/manto/registro.json, fuera de git) y solo funciona con
 * el servidor de desarrollo: el alojamiento de la web no permite escribir archivos. Al montar el pago habrá que
 * dar otra implementación de `Store` (una base de datos); el resto de la página no cambia.
 *
 * Lo que sale en `takenZones` y `ranking` es público. De quien dona solo puede salir `name`, y solo si ha pedido
 * aparecer; los demás datos llegarán con el formulario y no deben pasar por ahí.
 */
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { cellsOf, formatZone, toZones } from "./cuadritos";
import { quote } from "./zonas";

export interface Donation {
	/** "M-0001", "M-0002"… Los del cartón pluma pueden llevar la referencia que se quiera. */
	ref: string;
	/** Nombre con el que quien dona ha pedido aparecer en el ranking. Sin él, sale como anónimo. */
	name?: string;
	/** Fecha y hora ISO. */
	date: string;
	/** Zonas "columna-fila" o "columna-fila:columna-fila" (ver cuadritos.ts). */
	zones: string[];
	cells: number;
	/** Donativo en euros, al precio de ese día. */
	amount: number;
	status: "apartado" | "pagado";
}

interface Store {
	read(): Promise<Donation[]>;
	write(donations: Donation[]): Promise<void>;
}

const FILE = resolve(".temp/manto/registro.json");
const localFile: Store = {
	async read() {
		try {
			return JSON.parse(await readFile(FILE, "utf8"));
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
			throw error;
		}
	},
	async write(donations) {
		await mkdir(dirname(FILE), { recursive: true });
		// Primero a un archivo aparte: si algo falla a medias, el registro no se queda cortado.
		await writeFile(`${FILE}.tmp`, `${JSON.stringify(donations, null, "\t")}\n`);
		await rename(`${FILE}.tmp`, FILE);
	},
};
const store: Store | undefined = import.meta.env.DEV ? localFile : undefined;

/** false mientras no haya dónde guardar: la página deja elegir, pero no apartar. */
export const canReserve = store !== undefined;

const takenIn = (donations: Donation[]) => cellsOf(donations.flatMap((donation) => donation.zones));

/** Zonas que ya tienen dueño, sin decir de quién son. */
export async function takenZones(): Promise<string[]> {
	return toZones(takenIn((await store?.read()) ?? [])).map(formatZone);
}

/** Donativos de mayor a menor; si empatan, primero el más antiguo. */
export async function ranking(): Promise<Pick<Donation, "name" | "cells" | "amount">[]> {
	const donations = (await store?.read()) ?? [];
	return donations
		.toSorted((a, b) => b.amount - a.amount || a.date.localeCompare(b.date))
		.map(({ name, cells, amount }) => ({ name, cells, amount }));
}

export type Reservation = { ok: true; donation: Donation } | { ok: false; reason: "closed" | "empty" | "taken" };

/** Las peticiones pasan de una en una: dos personas no pueden llevarse el mismo cuadrito. */
let queue: Promise<unknown> = Promise.resolve();

export function reserve(zones: readonly unknown[]): Promise<Reservation> {
	const turn = queue.then(async (): Promise<Reservation> => {
		if (!store) return { ok: false, reason: "closed" };
		const cells = cellsOf(zones);
		if (cells.size === 0) return { ok: false, reason: "empty" };
		const donations = await store.read();
		const taken = takenIn(donations);
		if ([...cells].some((cell) => taken.has(cell))) return { ok: false, reason: "taken" };

		const last = Math.max(0, ...donations.map(({ ref }) => Number(/^M-(\d+)$/.exec(ref)?.[1] ?? 0)));
		const donation: Donation = {
			ref: `M-${String(last + 1).padStart(4, "0")}`,
			date: new Date().toISOString(),
			zones: toZones(cells).map(formatZone),
			cells: cells.size,
			amount: quote(cells, taken).amount,
			status: "apartado",
		};
		await store.write([...donations, donation]);
		return { ok: true, donation };
	});
	queue = turn.catch(() => undefined);
	return turn;
}
