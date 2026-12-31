// Recibe las ventas de cada puesto. Repetir un envío es inocuo: el identificador de la venta es único.
import { json, ruta, tieneRol } from "@/lib/bunuelada/acceso";
import { sql } from "@/lib/bunuelada/bd";
import { guardarVentas } from "@/lib/bunuelada/cierres";
import { jornadaDe, ventaValida } from "@/lib/bunuelada/nucleo";

export const prerender = false;

/** Número del dispositivo en esa jornada: el siguiente libre la primera vez, el mismo después. */
async function puestoDe(jornada: string, dispositivo: string, pendientes: number): Promise<string> {
	// Una sola sentencia: dos dispositivos que entren a la vez no pueden recibir el mismo número.
	const [{ numero }] = await sql(
		`INSERT INTO bunuelada_puestos (jornada, dispositivo, numero, visto, pendientes)
		 SELECT ?1, ?2, COALESCE(MAX(numero), 0) + 1, ?3, ?4 FROM bunuelada_puestos WHERE jornada = ?1
		 ON CONFLICT (jornada, dispositivo) DO UPDATE SET visto = excluded.visto, pendientes = excluded.pendientes
		 RETURNING numero`,
		[jornada, dispositivo, Date.now(), pendientes],
	);
	return `Puesto ${numero}`;
}

export const POST = ruta(async (contexto, { dispositivo, ventas, pendientes }) => {
	if (!tieneRol(contexto, "puesto")) return json({ error: "acceso" }, 401);
	if (typeof dispositivo !== "string" || !dispositivo || dispositivo.length > 64) return json({ error: "formato" }, 400);
	if (!Array.isArray(ventas) || ventas.length > 100) return json({ error: "formato" }, 400);

	const validas = ventas.filter((v) => ventaValida(v) && v.dispositivo === dispositivo);
	const rechazadas = ventas.filter((v) => !validas.includes(v)).map((v) => v?.id);

	const hoy = jornadaDe(Date.now());
	const puestos = new Map<string, string>();
	const restantes = Math.max(0, (Number(pendientes) || 0) - validas.length);
	// Las ventas hechas sin conexión pueden ser de otro día: cada una lleva el número de su jornada.
	for (const jornada of new Set([hoy, ...validas.map((v) => jornadaDe(v.creada))])) {
		puestos.set(jornada, await puestoDe(jornada, dispositivo, restantes));
	}

	if (validas.length > 0) {
		const filas = validas.map((v) => ({ ...v, jornada: jornadaDe(v.creada), puesto: puestos.get(jornadaDe(v.creada)), lineas: JSON.stringify(v.lineas) }));
		await guardarVentas(filas);
	}

	const [anuladas, cierres] = await Promise.all([
		sql(`SELECT id FROM bunuelada_ventas WHERE jornada = ?1 AND dispositivo = ?2 AND anulada = 1`, [hoy, dispositivo]),
		sql(`SELECT dispositivo FROM bunuelada_cierres WHERE jornada = ?1 AND dispositivo IN ('', ?2)`, [hoy, dispositivo]),
	]);

	return json({
		puesto: puestos.get(hoy),
		aceptadas: validas.map((v) => v.id),
		rechazadas,
		anuladas: anuladas.map((f) => f.id),
		cierre: { jornada: hoy, dia: cierres.some((c) => c.dispositivo === ""), puesto: cierres.some((c) => c.dispositivo !== "") },
	});
});
