/**
 * Scripts de página con ClientRouter.
 *
 * Con la navegación de Astro el documento no se recarga: un script de página solo se ejecuta la
 * primera vez. `onPage` registra la preparación para cada página que se muestre (`astro:page-load`)
 * y le da una señal que se aborta antes del siguiente cambio, para retirar escuchadores de window,
 * document u observadores. El registro va en window para no duplicarse si el script se vuelve a ejecutar.
 */

declare global {
	interface Window {
		__onPageSetups?: Set<string>;
	}
}

export function onPage(key: string, setup: (signal: AbortSignal) => void): void {
	const registered = (window.__onPageSetups ??= new Set());
	if (registered.has(key)) return;
	registered.add(key);

	document.addEventListener("astro:page-load", () => {
		const controller = new AbortController();
		document.addEventListener("astro:before-swap", () => controller.abort(), { once: true });
		setup(controller.signal);
	});
}
