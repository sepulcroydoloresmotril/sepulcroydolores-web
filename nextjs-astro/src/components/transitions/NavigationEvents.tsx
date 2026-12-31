"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, ViewTransition } from "react";

/**
 * Equivalente del <script is:inline> de Layout.astro (eventos de ClientRouter de Astro):
 *
 *  astro:before-preparation -> `vt-leaving` en <html> al iniciar la navegación.
 *  astro:before-swap        -> en la página nueva: `vt-arrival` + `vt-in` (se quita `vt-in` al terminar la transición).
 *                              (La clase `dark` no hace falta restaurarla: en Next el <html> persiste.)
 *  astro:after-swap         -> actualiza #header-nav (`is-scrolled` si scrollY>24 y --header-surface-opacity).
 *
 * Next/React no emiten eventos de navegación. Cuando una navegación (Link / router.push) cambia la UI, React
 * llama a `document.startViewTransition({ update, types })`. Aquí se envuelve esa función una sola vez:
 * antes de la llamada se añade `vt-leaving` (antes de capturar la página vieja) y, tras `update` (ya con el DOM
 * nuevo, antes de capturar la nueva), se hace el "swap" de clases y la actualización de la cabecera.
 * No se tocan las transiciones que no son navegaciones: tema (`html.theme-switching`) y visor de fotos (`html.vt-viewer`).
 *
 * React solo inicia la transición si hay algún <ViewTransition> animable que cambie. El centinela de abajo
 * (1px, clave = ruta) entra y sale en cada navegación, lo que arranca la transición del documento; el fundido
 * de `root` y las reglas ::view-transition-* de globals.css hacen el resto. El centinela no se anima (ver globals.css).
 *
 * Limitación: React no anima el historial del navegador (atrás/adelante): ahí no hay fundido ni nombres compartidos,
 * pero `vt-arrival` y la cabecera sí se actualizan (efecto de pathname).
 */

type Updater = () => void | Promise<void>;
type StartArg = Updater | { update?: Updater; types?: string[] } | undefined;

declare global {
	interface Window {
		__sepulcroRouter?: boolean;
	}
}

function syncHeader() {
	const header = document.getElementById("header-nav");
	header?.classList.toggle("is-scrolled", window.scrollY > 24);
	header?.style.setProperty("--header-surface-opacity", String(Math.min(Math.max(window.scrollY, 0) / 64, 1)));
}

function patchStartViewTransition() {
	if (window.__sepulcroRouter || typeof document.startViewTransition !== "function") return;
	window.__sepulcroRouter = true;
	const root = document.documentElement;
	const original = document.startViewTransition.bind(document) as (arg?: StartArg) => ViewTransition;

	document.startViewTransition = ((arg?: StartArg) => {
		// Temas y visor de fotos usan su propia transición: no son navegaciones.
		if (root.classList.contains("theme-switching") || root.classList.contains("vt-viewer")) return original(arg);

		// Foto y título solo viajan de la tarjeta a la cabecera, nunca de vuelta (ver globals.css).
		root.classList.add("vt-leaving");
		const update = typeof arg === "function" ? arg : arg?.update;
		const swap = async () => {
			try {
				await update?.();
			} finally {
				root.classList.remove("vt-leaving");
				root.classList.add("vt-arrival", "vt-in");
				syncHeader();
			}
		};
		const transition = original(typeof arg === "function" || !arg ? swap : { ...arg, update: swap });
		const done = () => root.classList.remove("vt-in");
		transition.finished.then(done, done);
		return transition;
	}) as typeof document.startViewTransition;
}

export default function NavigationEvents() {
	const pathname = usePathname();
	// Ruta anterior: solo hay llegada si cambia (en desarrollo React ejecuta dos veces el efecto de montaje).
	const previous = useRef(pathname);

	useEffect(patchStartViewTransition, []);

	useEffect(() => {
		// Ojo: React ejecuta este efecto cuando la transición YA ha terminado. No cambies aquí clases de las que
		// dependan las animaciones de la cabecera: se reiniciarían (parpadeo).
		// Cubre también atrás/adelante, donde React no usa startViewTransition.
		if (previous.current !== pathname) {
			const root = document.documentElement;
			root.classList.remove("vt-leaving");
			root.classList.add("vt-arrival");
			syncHeader();
		}
		previous.current = pathname;
	}, [pathname]);

	return (
		<ViewTransition key={pathname} default="none" enter="vt-sentinel" exit="vt-sentinel">
			<span aria-hidden="true" className="vt-sentinel" />
		</ViewTransition>
	);
}
