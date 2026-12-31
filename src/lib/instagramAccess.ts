/**
 * Acceso al generador de publicaciones de Instagram (/theme-r/instagram).
 *
 * La contraseña vive solo en el servidor (INSTAGRAM_PASSWORD, en .env o en Vercel) y nunca llega al
 * navegador. Al acertarla se guarda una cookie httpOnly con una firma derivada de la contraseña:
 * si se cambia la contraseña, todas las sesiones abiertas dejan de valer.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ACCESS_PATH = "/theme-r/instagram";
/** Portada a la que se vuelve desde el generador: la del theme Rompedor. */
export const HOME_PATH = "/theme-r/";
export const ACCESS_COOKIE = "ig_acceso";
/** Duración de la sesión: siete días. */
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 7;

const digest = (value: string) => createHash("sha256").update(value).digest();

/** Compara en tiempo constante, para no dar pistas por lo que tarda la respuesta. */
export function samePassword(given: string, expected: string): boolean {
	return timingSafeEqual(digest(given), digest(expected));
}

export function accessToken(password: string): string {
	return createHmac("sha256", password).update("sepulcroydolores:instagram:v1").digest("hex");
}

export function isAuthorized(cookie: string | undefined, password: string): boolean {
	if (!cookie) return false;
	const expected = Buffer.from(accessToken(password));
	const given = Buffer.from(cookie);
	return given.length === expected.length && timingSafeEqual(given, expected);
}
