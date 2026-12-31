/**
 * Filtros y paginación de las páginas interiores con ClientRouter.
 *
 * Los enlaces con `data-partial-link` (filtros y paginación) navegan con el router de Astro, que
 * cambia la página con un fundido. Aquí solo se ajusta lo que el router haría distinto:
 * - el scroll no vuelve arriba: se queda donde estaba, para seguir viendo el listado;
 * - mientras carga, el contenido se atenúa (`aria-busy`);
 * - el foco pasa al filtro activo, para no perder la posición con teclado.
 * Con `data-partial-link="top"` (paginación), si el principio del listado ha quedado por encima
 * de la pantalla, se lleva a la vista.
 *
 * Atrás/adelante los gestiona el router, que restaura el scroll guardado.
 * Sin JavaScript, los enlaces navegan con normalidad.
 */

const REGION = ".page-surface";

declare global {
	interface Window {
		__partialNav?: boolean;
	}
}

if (!window.__partialNav) {
	window.__partialNav = true;

	let pending: { scrollY: number; toTop: boolean } | undefined;

	document.addEventListener("astro:before-preparation", (event) => {
		const link = (event.sourceElement as Element | undefined)?.closest?.<HTMLAnchorElement>("a[data-partial-link]");
		pending = link ? { scrollY: window.scrollY, toTop: link.dataset.partialLink === "top" } : undefined;
		if (link) document.querySelector(REGION)?.setAttribute("aria-busy", "true");
	});

	// Dentro del cambio de página, antes de capturar la nueva: el scroll se queda donde estaba.
	document.addEventListener("astro:after-swap", () => {
		if (!pending) return;
		window.scrollTo({ top: pending.scrollY, left: 0, behavior: "instant" });
	});

	document.addEventListener("astro:page-load", () => {
		if (!pending) return;
		const { toTop } = pending;
		pending = undefined;
		const region = document.querySelector<HTMLElement>(REGION);
		if (!region) return;

		const active = region.querySelector<HTMLElement>("[data-partial-link][aria-current]");
		active?.focus({ preventScroll: true });

		if (toTop && region.getBoundingClientRect().top < 0) {
			const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			region.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
		}
	});
}

export {};
