"use client";

import { useEffect } from "react";

/** Paneles por ancla de /patrimonio/musical: el menú lateral cambia el bloque visible sin tocar la cabecera. */
export default function MusicalPanels() {
	useEffect(() => {
		const controller = new AbortController();
		const { signal } = controller;
		const panels = [...document.querySelectorAll<HTMLElement>("[data-panel]")];
		const links = [...document.querySelectorAll<HTMLAnchorElement>('aside nav a[href^="#"]')];
		const cardLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-panel] a[href^="#"]')];
		const surface = document.querySelector<HTMLElement>(".page-surface");

		if (panels.length > 1) {
			const onClass = links.find((a) => a.hasAttribute("aria-current"))?.className ?? "";
			const offClass = links.find((a) => !a.hasAttribute("aria-current"))?.className ?? "";

			const show = (id: string) => {
				const target = panels.find((p) => p.id === id) ?? panels[0];
				panels.forEach((p) => (p.hidden = p !== target));
				links.forEach((a) => {
					const current = a.getAttribute("href") === `#${target.id}`;
					a.className = current ? onClass : offClass;
					if (current) a.setAttribute("aria-current", "page");
					else a.removeAttribute("aria-current");
				});
				return target;
			};

			const go = (event: Event) => {
				const id = (event.currentTarget as HTMLAnchorElement).getAttribute("href")!.slice(1);
				event.preventDefault();
				history.replaceState(null, "", `#${id}`);
				show(id);
				// Solo sube hasta el principio del contenido si se ha bajado más allá; la cabecera no cambia.
				if (surface && surface.getBoundingClientRect().top < 0) surface.scrollIntoView({ behavior: "smooth" });
			};

			[...links, ...cardLinks].forEach((a) => a.addEventListener("click", go, { signal }));
			show(location.hash.slice(1));
			window.addEventListener("hashchange", () => show(location.hash.slice(1)), { signal });
		}
		return () => controller.abort();
	}, []);
	return null;
}
