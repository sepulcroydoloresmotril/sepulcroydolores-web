// Foto del ticket de un gasto. Solo para el responsable.
import { json, ruta, tieneRol } from "@/lib/bunuelada/acceso";
import { sql } from "@/lib/bunuelada/bd";

export const prerender = false;

export const GET = ruta(async (contexto) => {
	if (!tieneRol(contexto, "responsable")) return json({ error: "acceso" }, 401);
	const [fila] = await sql(`SELECT foto FROM bunuelada_fotos WHERE gasto = ?1`, [contexto.url.searchParams.get("gasto") ?? ""]);
	if (!fila) return json({ error: "no-existe" }, 404);
	return new Response(new Uint8Array(Buffer.from(fila.foto, "base64")), {
		headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
	});
});
