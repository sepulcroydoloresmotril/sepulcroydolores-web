/** Estado compartido entre PartialLink (inicio) y PartialNavEvents (fin) de una navegación parcial. */
export interface PendingPartialNav {
	scrollY: number;
	toTop: boolean;
	/** Ruta + query de destino, para saber cuándo ha llegado. */
	target: string;
}

export const REGION = ".page-surface";

export const partialNavState: { pending?: PendingPartialNav; timer?: number } = {};

export function setBusy(on: boolean) {
	const region = document.querySelector(REGION);
	if (on) region?.setAttribute("aria-busy", "true");
	else region?.removeAttribute("aria-busy");
}

export function clearPending() {
	window.clearTimeout(partialNavState.timer);
	partialNavState.pending = undefined;
	setBusy(false);
}
