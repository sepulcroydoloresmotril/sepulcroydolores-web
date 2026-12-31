import { NextResponse, type NextRequest } from "next/server";
import { isHiddenPath } from "@/lib/hiddenPages";
import { isLxxvGatedPath, isLxxvVisible } from "@/lib/lxxv";

/**
 * Port de src/middleware.ts (Astro). En Next 16 `middleware` se llama `proxy`.
 *
 * - Páginas ocultas (src/lib/hiddenPages.ts): 404 siempre.
 * - Rutas del LXXV (src/lib/lxxv.ts): 404 mientras SHOW_LXXV_ANIVERSARIO no sea "true".
 *
 * El 404 es una reescritura con status 404 (la URL del navegador no cambia) a una página normal,
 * /error-404 (es) o /en/error-404 (en), que renderiza la vista de 404 dentro de su root layout.
 * (notFound() no sirve aquí: con varios root layouts Next lo renderiza como shell de error sin SSR.)
 * La ruta pedida originalmente viaja en la cabecera de petición `x-requested-path`.
 */
export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	const isErrorPage = /^(?:\/en)?\/error-404\/?$/.test(pathname);
	if (isErrorPage || isHiddenPath(pathname) || (!isLxxvVisible() && isLxxvGatedPath(pathname))) {
		const isEnglish = /^\/en(?:\/|$)/.test(pathname);
		const target = request.nextUrl.clone();
		target.pathname = isEnglish ? "/en/error-404" : "/error-404";
		const headers = new Headers(request.headers);
		headers.set("x-requested-path", pathname);
		return NextResponse.rewrite(target, { request: { headers }, status: 404 });
	}

	return NextResponse.next();
}

export const config = {
	// Todo salvo estáticos de Next y archivos con extensión (public/).
	matcher: ["/((?!_next/|.*\\..*).*)"],
};
