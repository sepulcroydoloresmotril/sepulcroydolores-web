// Acceso a la base de datos D1 de Cloudflare desde las funciones de Vercel.
// En desarrollo, si no hay D1 configurada, usa un archivo SQLite local.
import { getSecret } from "astro:env/server";

type Fila = Record<string, any>;
type Consulta = (sql: string, params?: (string | number)[]) => Promise<Fila[]>;

export class SinBaseDeDatos extends Error {}

const ESQUEMA = `
CREATE TABLE IF NOT EXISTS bunuelada_ventas (
	id TEXT PRIMARY KEY, jornada TEXT NOT NULL, dispositivo TEXT NOT NULL, puesto TEXT NOT NULL,
	creada INTEGER NOT NULL, lineas TEXT NOT NULL, total INTEGER NOT NULL, pago TEXT NOT NULL,
	entregado INTEGER NOT NULL, cambio INTEGER NOT NULL, bote INTEGER NOT NULL DEFAULT 0, anulada INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS bunuelada_ventas_jornada ON bunuelada_ventas (jornada, creada);
CREATE TABLE IF NOT EXISTS bunuelada_gastos (
	id TEXT PRIMARY KEY, jornada TEXT NOT NULL, concepto TEXT NOT NULL, importe INTEGER NOT NULL, creado INTEGER NOT NULL,
	tipo TEXT NOT NULL DEFAULT 'gasto' -- o "datafono": total del cierre de un datáfono
);
CREATE TABLE IF NOT EXISTS bunuelada_fotos (gasto TEXT PRIMARY KEY, foto TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS bunuelada_caja (jornada TEXT PRIMARY KEY, fondo INTEGER NOT NULL DEFAULT 0, contado INTEGER);
CREATE TABLE IF NOT EXISTS bunuelada_puestos (
	jornada TEXT NOT NULL, dispositivo TEXT NOT NULL, numero INTEGER NOT NULL, visto INTEGER NOT NULL, pendientes INTEGER NOT NULL,
	PRIMARY KEY (jornada, dispositivo)
);
CREATE TABLE IF NOT EXISTS bunuelada_cierres (jornada TEXT NOT NULL, dispositivo TEXT NOT NULL, cerrado INTEGER NOT NULL, PRIMARY KEY (jornada, dispositivo));
CREATE TABLE IF NOT EXISTS bunuelada_tardias (id TEXT PRIMARY KEY, jornada TEXT NOT NULL, total INTEGER NOT NULL, fila TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS bunuelada_intentos (ip TEXT PRIMARY KEY, desde INTEGER NOT NULL, fallos INTEGER NOT NULL);
`;

function consultaD1(cuenta: string, base: string, clave: string): Consulta {
	const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cuenta)}/d1/database/${encodeURIComponent(base)}/query`;
	return async (sql, params = []) => {
		const respuesta = await fetch(url, {
			method: "POST",
			headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
			// La API recibe los parámetros como texto; las columnas INTEGER los convierten al guardar y al comparar.
			body: JSON.stringify({ sql, params: params.map(String) }),
			signal: AbortSignal.timeout(8000),
		});
		const datos: any = await respuesta.json().catch(() => null);
		if (!respuesta.ok || !datos?.success) {
			throw new Error(`D1 respondió ${respuesta.status}: ${JSON.stringify(datos?.errors ?? null)}`);
		}
		return datos.result?.at(-1)?.results ?? [];
	};
}

async function consultaLocal(): Promise<Consulta> {
	// @ts-ignore: los tipos de Node instalados son anteriores a node:sqlite.
	const { DatabaseSync } = await import("node:sqlite");
	const { mkdirSync } = await import("node:fs");
	mkdirSync(".astro", { recursive: true });
	const base = new DatabaseSync(".astro/bunuelada-local.sqlite");
	return async (sql, params = []) => {
		if (params.length === 0 && sql.trim().split(";").filter((s) => s.trim()).length > 1) {
			base.exec(sql);
			return [];
		}
		return base.prepare(sql).all(...params.map(String)) as Fila[];
	};
}

let lista: Promise<Consulta> | undefined;

async function abrir(): Promise<Consulta> {
	const cuenta = getSecret("CLOUDFLARE_ACCOUNT_ID");
	const base = getSecret("CLOUDFLARE_D1_DATABASE_ID");
	const clave = getSecret("CLOUDFLARE_D1_TOKEN");
	let consulta: Consulta;
	if (cuenta && base && clave) consulta = consultaD1(cuenta, base, clave);
	else if (import.meta.env.DEV) consulta = await consultaLocal();
	else throw new SinBaseDeDatos("Faltan las variables CLOUDFLARE_* de la base de datos");
	await consulta(ESQUEMA);
	return consulta;
}

/** Ejecuta una consulta; la primera vez crea las tablas si no existen. */
export const sql: Consulta = async (texto, params) => {
	lista ??= abrir().catch((error) => {
		lista = undefined; // que la siguiente petición lo vuelva a intentar
		throw error;
	});
	return (await lista)(texto, params);
};
