"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { clearPending, partialNavState, REGION } from "./partialNavState";

/**
 * Fin de una navegación parcial (equivale a `astro:after-swap` + `astro:page-load` de partialNav.ts):
 * quita `aria-busy`, mantiene el scroll, pasa el foco al enlace activo y, con `top`, lleva el principio
 * de `.page-surface` a la vista. Montar una sola vez en los root layouts, junto a NavigationEvents.
 */
function Observer() {
	const pathname = usePathname();
	const search = useSearchParams().toString();

	useEffect(() => {
		const pending = partialNavState.pending;
		if (!pending) return;
		const current = pathname + (search ? `?${search}` : "");
		if (current !== pending.target) return;
		clearPending();

		window.scrollTo({ top: pending.scrollY, left: 0, behavior: "instant" });
		const region = document.querySelector<HTMLElement>(REGION);
		if (!region) return;
		region.querySelector<HTMLElement>("[data-partial-link][aria-current]")?.focus({ preventScroll: true });

		if (pending.toTop && region.getBoundingClientRect().top < 0) {
			const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			region.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
		}
	}, [pathname, search]);

	return null;
}

export default function PartialNavEvents() {
	return (
		<Suspense fallback={null}>
			<Observer />
		</Suspense>
	);
}
