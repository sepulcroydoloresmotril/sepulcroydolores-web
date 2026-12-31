// Cierre de los puestos y de la jornada. Cerrar la jornada cierra también todos sus puestos.
import { sql } from "./bd";

/** En la tabla de cierres, el de la jornada entera va sin dispositivo. */
const JORNADA = "";

const COLUMNAS = "id, jornada, dispositivo, puesto, creada, lineas, total, pago, entregado, cambio, bote";
const campos = (json: string) => COLUMNAS.split(", ").map((c) => `${json}->>'${c}'`).join(", ");
const ABIERTA = (jornada: string) => `NOT EXISTS (SELECT 1 FROM bunuelada_cierres WHERE dispositivo = '${JORNADA}' AND jornada = ${jornada})`;

export async function horaDeCierre(jornada: string, dispositivo = JORNADA): Promise<number | null> {
	const [fila] = await sql(`SELECT cerrado FROM bunuelada_cierres WHERE jornada = ?1 AND dispositivo = ?2`, [jornada, dispositivo]);
	return fila?.cerrado ?? null;
}

export const cerrar = (jornada: string, dispositivo = JORNADA) =>
	sql(`INSERT INTO bunuelada_cierres (jornada, dispositivo, cerrado) VALUES (?1, ?2, ?3) ON CONFLICT (jornada, dispositivo) DO NOTHING`, [jornada, dispositivo, Date.now()]);

/** Al reabrir la jornada, los puestos cerrados por su cuenta siguen cerrados. */
export async function reabrir(jornada: string, dispositivo = JORNADA) {
	await sql(`DELETE FROM bunuelada_cierres WHERE jornada = ?1 AND dispositivo = ?2`, [jornada, dispositivo]);
	if (dispositivo === JORNADA) await sumarTardias(jornada);
}

/** Guarda ventas ya comprobadas. Las de una jornada cerrada quedan aparte, para no alterar una caja ya contada. */
export async function guardarVentas(filas: Record<string, unknown>[]) {
	const datos = JSON.stringify(filas);
	await sql(
		`INSERT INTO bunuelada_ventas (${COLUMNAS}) SELECT ${campos("value")} FROM json_each(?1)
		 WHERE ${ABIERTA("value->>'jornada'")} ON CONFLICT (id) DO NOTHING`,
		[datos],
	);
	// Todo lo que no haya entrado arriba. Así ninguna venta se da por recibida sin estar guardada.
	await sql(
		`INSERT INTO bunuelada_tardias (id, jornada, total, fila) SELECT value->>'id', value->>'jornada', value->>'total', value FROM json_each(?1)
		 WHERE value->>'id' NOT IN (SELECT id FROM bunuelada_ventas) ON CONFLICT (id) DO NOTHING`,
		[datos],
	);
}

/** Pasa a la liquidación las ventas tardías, solo si la jornada está abierta. */
export async function sumarTardias(jornada: string) {
	await sql(`INSERT INTO bunuelada_ventas (${COLUMNAS}) SELECT ${campos("fila")} FROM bunuelada_tardias WHERE jornada = ?1 AND ${ABIERTA("?1")} ON CONFLICT (id) DO NOTHING`, [jornada]);
	await sql(`DELETE FROM bunuelada_tardias WHERE jornada = ?1 AND id IN (SELECT id FROM bunuelada_ventas)`, [jornada]);
}
