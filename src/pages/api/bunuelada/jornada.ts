// Datos de toda la jornada y operaciones de caja. Solo para el responsable.
import { entrar, json, ruta, tieneRol } from "@/lib/bunuelada/acceso";
import { sql } from "@/lib/bunuelada/bd";
import { cerrar, horaDeCierre, reabrir, sumarTardias } from "@/lib/bunuelada/cierres";
import { esJornada } from "@/lib/bunuelada/nucleo";

export const prerender = false;

const importe = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0 && (v as number) < 100_000_000;
const id = (v: unknown): v is string => typeof v === "string" && v.length > 0 && v.length <= 64;

/** JPEG en base64, ya reducido en el dispositivo. */
const esFoto = (v: unknown): v is string => typeof v === "string" && v.length <= 1_000_000 && v.startsWith("/9j/") && /^[A-Za-z0-9+/]+={0,2}$/.test(v);

export const GET = ruta(async (contexto) => {
	if (!tieneRol(contexto, "responsable")) return json({ error: "acceso" }, 401);
	const fecha = contexto.url.searchParams.get("fecha");
	if (!esJornada(fecha)) return json({ error: "formato" }, 400);

	const cierre = await horaDeCierre(fecha);
	const [tardias] = await sql(`SELECT COUNT(*) AS n, COALESCE(SUM(total), 0) AS total FROM bunuelada_tardias WHERE jornada = ?1`, [fecha]);
	if (tardias.n > 0 && !cierre) await sumarTardias(fecha);

	const [ventas, apuntes, caja, puestos, fechas] = await Promise.all([
		sql(`SELECT * FROM bunuelada_ventas WHERE jornada = ?1 ORDER BY creada`, [fecha]),
		sql(`SELECT id, tipo, concepto, importe, creado, id IN (SELECT gasto FROM bunuelada_fotos) AS foto FROM bunuelada_gastos WHERE jornada = ?1 ORDER BY creado`, [fecha]),
		sql(`SELECT fondo, contado FROM bunuelada_caja WHERE jornada = ?1`, [fecha]),
		sql(`SELECT p.dispositivo, 'Puesto ' || p.numero AS puesto, p.visto, p.pendientes, c.cerrado FROM bunuelada_puestos p
			 LEFT JOIN bunuelada_cierres c ON c.jornada = p.jornada AND c.dispositivo = p.dispositivo WHERE p.jornada = ?1 ORDER BY p.numero`, [fecha]),
		sql(`SELECT DISTINCT jornada FROM bunuelada_ventas ORDER BY jornada DESC LIMIT 60`),
	]);
	return json({
		ventas: ventas.map(({ jornada: _, ...v }) => ({ ...v, lineas: JSON.parse(v.lineas), anulada: Boolean(v.anulada) })),
		gastos: apuntes.filter((a) => a.tipo === "gasto"),
		datafonos: apuntes.filter((a) => a.tipo === "datafono"),
		caja: caja[0] ?? { fondo: 0, contado: null },
		puestos,
		cierre,
		tardias: cierre ? tardias : { n: 0, total: 0 },
		fechas: fechas.map((f) => f.jornada),
	});
});

export const POST = ruta(async (contexto, c) => {
	if (!tieneRol(contexto, "responsable")) return json({ error: "acceso" }, 401);

	if (c.accion === "cerrar-jornada" && esJornada(c.fecha)) {
		await cerrar(c.fecha);
		return json({ ok: true });
	}
	if (c.accion === "reabrir-jornada" && esJornada(c.fecha) && typeof c.codigo === "string" && c.codigo.length <= 100) {
		const resultado = await entrar(contexto, "responsable", c.codigo.trim());
		if (resultado !== "ok") return json({ error: resultado }, resultado === "bloqueado" ? 429 : 401);
		await reabrir(c.fecha);
		return json({ ok: true });
	}

	// Con la jornada cerrada no se toca nada: primero hay que reabrirla.
	const tabla = c.accion === "anular" ? "bunuelada_ventas" : c.accion === "quitar-gasto" || c.accion === "foto" ? "bunuelada_gastos" : null;
	const jornada = tabla && id(c.id) ? (await sql(`SELECT jornada FROM ${tabla} WHERE id = ?1`, [c.id]))[0]?.jornada : c.fecha;
	if (esJornada(jornada) && (await horaDeCierre(jornada))) return json({ error: "jornada-cerrada" }, 409);

	switch (c.accion) {
		case "anular":
			if (!id(c.id) || typeof c.anulada !== "boolean") break;
			await sql(`UPDATE bunuelada_ventas SET anulada = ?2 WHERE id = ?1`, [c.id, c.anulada ? 1 : 0]);
			return json({ ok: true });
		case "gasto":
		case "datafono": {
			const concepto = typeof c.concepto === "string" ? c.concepto.trim() : "";
			if (!esJornada(c.fecha) || !id(c.id) || !concepto || concepto.length > 80 || !importe(c.importe)) break;
			// Un datáfono puede cerrar a cero; un gasto no.
			if (c.accion === "gasto" && c.importe === 0) break;
			if (c.sinTicket !== true && !esFoto(c.foto)) break;
			// La foto va primero: si falla, el gasto no queda anotado sin ella.
			if (c.sinTicket !== true) await sql(`INSERT INTO bunuelada_fotos (gasto, foto) VALUES (?1, ?2) ON CONFLICT (gasto) DO UPDATE SET foto = excluded.foto`, [c.id, c.foto]);
			await sql(`INSERT INTO bunuelada_gastos (id, jornada, concepto, importe, creado, tipo) VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT (id) DO NOTHING`, [c.id, c.fecha, concepto, c.importe, Date.now(), c.accion]);
			return json({ ok: true });
		}
		case "cerrar-puesto":
		case "reabrir-puesto":
			if (!esJornada(c.fecha) || !id(c.dispositivo)) break;
			await (c.accion === "cerrar-puesto" ? cerrar : reabrir)(c.fecha, c.dispositivo);
			return json({ ok: true });
		case "foto":
			if (!id(c.id) || !jornada || !esFoto(c.foto)) break;
			await sql(`INSERT INTO bunuelada_fotos (gasto, foto) VALUES (?1, ?2) ON CONFLICT (gasto) DO UPDATE SET foto = excluded.foto`, [c.id, c.foto]);
			return json({ ok: true });
		case "quitar-gasto":
			if (!id(c.id)) break;
			await sql(`DELETE FROM bunuelada_fotos WHERE gasto = ?1`, [c.id]);
			await sql(`DELETE FROM bunuelada_gastos WHERE id = ?1`, [c.id]);
			return json({ ok: true });
		case "fondo":
			if (!esJornada(c.fecha) || !importe(c.importe)) break;
			await sql(`INSERT INTO bunuelada_caja (jornada, fondo) VALUES (?1, ?2) ON CONFLICT (jornada) DO UPDATE SET fondo = excluded.fondo`, [c.fecha, c.importe]);
			return json({ ok: true });
		case "contado":
			if (!esJornada(c.fecha) || !(c.importe === null || importe(c.importe))) break;
			await sql(
				`INSERT INTO bunuelada_caja (jornada, contado) VALUES (?1, CAST(NULLIF(?2, '') AS INTEGER)) ON CONFLICT (jornada) DO UPDATE SET contado = excluded.contado`,
				[c.fecha, c.importe === null ? "" : c.importe],
			);
			return json({ ok: true });
	}
	return json({ error: "formato" }, 400);
});
