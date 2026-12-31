// Sesiones firmadas del TPV. El código del puesto permite vender; el PIN del responsable, ver y corregir la caja.
import { createHmac, timingSafeEqual } from "node:crypto";
import type { APIContext } from "astro";
import { getSecret } from "astro:env/server";
import { SinBaseDeDatos, sql } from "./bd";

export type Rol = "puesto" | "responsable";

const GALLETA: Record<Rol, string> = { puesto: "bunuelada_puesto", responsable: "bunuelada_responsable" };
const DURACION: Record<Rol, number> = { puesto: 7 * 24 * 3600, responsable: 2 * 3600 };
const VENTANA = 5 * 60_000;
const MAX_FALLOS = 15;

const codigoDe = (rol: Rol) => getSecret(rol === "puesto" ? "BUNUELADA_CODIGO_PUESTO" : "BUNUELADA_PIN_RESPONSABLE");

function firma(rol: Rol, caduca: number): string {
	// La clave de D1 es larga y secreta: sirve para firmar. Al incluir el código, cambiarlo cierra las sesiones abiertas.
	const secreto = getSecret("CLOUDFLARE_D1_TOKEN") ?? (import.meta.env.DEV ? "solo-desarrollo" : undefined);
	const codigo = codigoDe(rol);
	if (!secreto || !codigo) throw new SinBaseDeDatos("Falta configurar los accesos de la buñuelada");
	return createHmac("sha256", `bunuelada:${secreto}`).update(`${rol}.${caduca}.${codigo}`).digest("base64url");
}

function iguales(a: string, b: string): boolean {
	const resumen = (t: string) => createHmac("sha256", "comparar").update(t).digest();
	return timingSafeEqual(resumen(a), resumen(b));
}

export function tieneRol({ cookies }: APIContext, rol: Rol): boolean {
	const [caduca, sello] = (cookies.get(GALLETA[rol])?.value ?? "").split(".");
	if (!sello || !(Number(caduca) > Date.now())) return false;
	return iguales(sello, firma(rol, Number(caduca)));
}

export function cerrar({ cookies }: APIContext, rol: Rol) {
	cookies.delete(GALLETA[rol], { path: "/" });
}

export async function entrar(contexto: APIContext, rol: Rol, codigo: string): Promise<"ok" | "mal" | "bloqueado"> {
	const esperado = codigoDe(rol);
	if (!esperado) throw new SinBaseDeDatos("Falta configurar los accesos de la buñuelada");

	const ip = contexto.clientAddress;
	const ahora = Date.now();
	// Se cuenta el intento antes de comprobarlo, para que las peticiones simultáneas no se salten el límite.
	const [{ fallos }] = await sql(
		`INSERT INTO bunuelada_intentos (ip, desde, fallos) VALUES (?1, ?2, 1)
		 ON CONFLICT (ip) DO UPDATE SET
			fallos = CASE WHEN desde < ?3 THEN 1 ELSE fallos + 1 END,
			desde = CASE WHEN desde < ?3 THEN excluded.desde ELSE desde END
		 RETURNING fallos`,
		[ip, ahora, ahora - VENTANA],
	);
	if (Number(fallos) > MAX_FALLOS) return "bloqueado";
	if (!iguales(codigo, esperado)) return "mal";

	await sql(`UPDATE bunuelada_intentos SET fallos = MAX(fallos - 1, 0) WHERE ip = ?1`, [ip]);
	const caduca = ahora + DURACION[rol] * 1000;
	contexto.cookies.set(GALLETA[rol], `${caduca}.${firma(rol, caduca)}`, {
		path: "/",
		httpOnly: true,
		sameSite: "strict",
		secure: import.meta.env.PROD,
		maxAge: DURACION[rol],
	});
	return "ok";
}

export const json = (datos: unknown, status = 200) =>
	new Response(JSON.stringify(datos), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

/** Lee el cuerpo JSON y convierte los fallos en respuestas que la aplicación sabe explicar. */
export function ruta(atender: (contexto: APIContext, cuerpo: any) => Promise<Response>) {
	return async (contexto: APIContext) => {
		try {
			let cuerpo: any = null;
			if (contexto.request.method !== "GET") {
				if (!contexto.request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "formato" }, 415);
				cuerpo = await contexto.request.json().catch(() => null);
				if (!cuerpo || typeof cuerpo !== "object") return json({ error: "formato" }, 400);
			}
			return await atender(contexto, cuerpo);
		} catch (error) {
			console.error("[bunuelada]", error);
			return json({ error: error instanceof SinBaseDeDatos ? "sin-configurar" : "servidor" }, 503);
		}
	};
}
