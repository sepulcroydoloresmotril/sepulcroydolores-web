import { cerrar, entrar, json, ruta } from "@/lib/bunuelada/acceso";

export const prerender = false;

export const POST = ruta(async (contexto, { rol, codigo }) => {
	if ((rol !== "puesto" && rol !== "responsable") || typeof codigo !== "string" || codigo.length > 100) return json({ error: "formato" }, 400);
	const resultado = await entrar(contexto, rol, codigo.trim());
	if (resultado === "ok") return json({ ok: true });
	return json({ error: resultado }, resultado === "bloqueado" ? 429 : 401);
});

export const DELETE = ruta(async (contexto) => {
	cerrar(contexto, "responsable");
	return json({ ok: true });
});
