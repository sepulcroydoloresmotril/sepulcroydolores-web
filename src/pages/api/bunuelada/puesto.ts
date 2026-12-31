// Cierre y reapertura de un puesto desde su propio dispositivo.
import { entrar, json, ruta, tieneRol } from "@/lib/bunuelada/acceso";
import { cerrar, horaDeCierre, reabrir } from "@/lib/bunuelada/cierres";
import { jornadaDe } from "@/lib/bunuelada/nucleo";

export const prerender = false;

export const POST = ruta(async (contexto, { dispositivo, accion, codigo }) => {
	if (typeof dispositivo !== "string" || !dispositivo || dispositivo.length > 64) return json({ error: "formato" }, 400);
	const hoy = jornadaDe(Date.now());

	if (accion === "cerrar") {
		if (!tieneRol(contexto, "puesto")) return json({ error: "acceso" }, 401);
		await cerrar(hoy, dispositivo);
		return json({ ok: true });
	}
	if (accion === "reabrir" && typeof codigo === "string" && codigo.length <= 100) {
		const resultado = await entrar(contexto, "puesto", codigo.trim());
		if (resultado !== "ok") return json({ error: resultado }, resultado === "bloqueado" ? 429 : 401);
		if (await horaDeCierre(hoy)) return json({ error: "jornada-cerrada" }, 409);
		await reabrir(hoy, dispositivo);
		return json({ ok: true });
	}
	return json({ error: "formato" }, 400);
});
