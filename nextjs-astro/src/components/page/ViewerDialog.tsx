"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./PhotoViewer.module.css";
import "./PhotoViewer.css";

interface Props {
	label: string;
	photoOf: string;
	children: ReactNode;
}

/**
 * <dialog> del visor con el comportamiento del <script> de PhotoViewer.astro / AlbumGallery.astro:
 * se engancha a las miniaturas (`a.album-thumb`) de su galería (`[data-photo-gallery]` o `[data-album-gallery]`).
 */
export default function ViewerDialog({ label, photoOf, children }: Props) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		const gallery = dialog?.closest<HTMLElement>("[data-photo-gallery], [data-album-gallery]");
		if (!dialog || !gallery) return;
		const thumbs = [...gallery.querySelectorAll<HTMLAnchorElement>("a.album-thumb")];
		if (thumbs.length === 0 || typeof dialog.showModal !== "function") return;

		const controller = new AbortController();
		const { signal } = controller;
		const img = dialog.querySelector<HTMLImageElement>(`.${s["viewer-img"]}`)!;
		const text = dialog.querySelector<HTMLElement>(`.${s["viewer-text"]}`)!;
		const credit = dialog.querySelector<HTMLElement>(`.${s["viewer-credit"]}`)!;
		const count = dialog.querySelector<HTMLElement>(`.${s["viewer-count"]}`)!;
		const pattern = dialog.dataset.photoOf ?? "{n} / {total}";
		let current = 0;
		let opener: HTMLElement | null = null;
		let closeTimer: ReturnType<typeof setTimeout> | undefined;

		const preload = (i: number) => {
			const thumb = thumbs[(i + thumbs.length) % thumbs.length];
			if (thumb?.dataset.large) new Image().src = thumb.dataset.large;
		};

		const show = (i: number, animate = true, dir?: "next" | "prev") => {
			current = (i + thumbs.length) % thumbs.length;
			const data = thumbs[current].dataset;
			const src = data.large ?? "";
			img.classList.remove(s["is-entering"]);
			// Dirección del paso: la foto entra por ese lado (ver CSS).
			if (dir) img.dataset.dir = dir;
			else delete img.dataset.dir;
			img.src = src;
			img.alt = data.alt ?? "";
			// El fundido empieza cuando la foto ya está lista, y solo si sigue siendo la actual.
			if (animate) {
				img.decode().then(() => {
					if (img.getAttribute("src") !== src) return;
					void img.offsetWidth;
					img.classList.add(s["is-entering"]);
				}).catch(() => {});
			}
			text.textContent = data.caption ?? "";
			text.hidden = !data.caption;
			credit.textContent = data.credit ?? "";
			credit.hidden = !data.credit;
			count.textContent = thumbs.length > 1 ? pattern.replace("{n}", String(current + 1)).replace("{total}", String(thumbs.length)) : "";
			preload(current + 1);
			preload(current - 1);
		};

		// Nombre compartido: la miniatura crece hasta la foto del visor (View Transitions).
		const setShared = (el: HTMLElement | null, on: boolean) => {
			if (!el) return;
			if (on) {
				el.style.setProperty("view-transition-name", "viewer-photo");
				el.style.setProperty("view-transition-class", "vt-foto");
			} else {
				el.style.removeProperty("view-transition-name");
				el.style.removeProperty("view-transition-class");
			}
		};
		// Bloquea el scroll y deja el hueco de la barra (Chrome no respeta scrollbar-gutter
		// con barras de estilo propio): la página no se desplaza en horizontal.
		const lockScroll = () => {
			const root = document.documentElement;
			root.style.setProperty("--scrollbar-gap", `${window.innerWidth - root.clientWidth}px`);
			root.classList.add("viewer-open");
		};
		const openViewer = (i: number) => {
			show(i);
			lockScroll();
			dialog.showModal();
		};
		// Al cerrar, el visor se funde con la página (sin devolver la foto a su miniatura:
		// tras pasar de foto, la de origen puede no estar detrás).
		const closeViewer = () => {
			if (!dialog.open || dialog.classList.contains(s["is-closing"])) return;
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) return dialog.close();
			dialog.classList.add(s["is-closing"]);
			// Igual que la duración de viewer-out en el CSS.
			closeTimer = setTimeout(() => dialog.close(), 350);
		};

		// Al desmontar (cambio de página) se cierra el visor y se libera el scroll.
		signal.addEventListener("abort", () => {
			clearTimeout(closeTimer);
			if (dialog.open) dialog.close();
			document.documentElement.classList.remove("viewer-open");
		}, { once: true });

		thumbs.forEach((thumb, i) =>
			thumb.addEventListener("click", (event) => {
				if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
				event.preventDefault();
				opener = thumb;
				const from = thumb.querySelector("img");
				const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
				if (!document.startViewTransition || !from || reduce) return openViewer(i);
				setShared(from, true);
				document.documentElement.classList.add("vt-viewer");
				const transition = document.startViewTransition(async () => {
					setShared(from, false);
					show(i, false);
					setShared(img, true);
					lockScroll();
					dialog.showModal();
					// Espera a la foto grande (como mucho 300 ms) para que el final no salga vacío.
					await Promise.race([img.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 300))]);
				});
				transition.ready.catch(() => {});
				transition.finished.catch(() => {}).finally(() => {
					setShared(img, false);
					document.documentElement.classList.remove("vt-viewer");
				});
			}, { signal }),
		);

		dialog.addEventListener("close", () => {
			dialog.classList.remove(s["is-closing"]);
			document.documentElement.classList.remove("viewer-open");
			img.removeAttribute("src");
			opener?.focus({ preventScroll: true });
		}, { signal });

		dialog.addEventListener("click", (event) => {
			const target = event.target as HTMLElement;
			const step = target.closest<HTMLElement>("[data-step]");
			if (step) {
				const delta = Number(step.dataset.step);
				return show(current + delta, true, delta > 0 ? "next" : "prev");
			}
			if (target.closest("[data-close]")) return closeViewer();
			// Pulsar fuera de la foto, del pie y de los botones cierra el visor.
			if (!target.closest(`.${s["viewer-img"]}, .${s["viewer-caption"]}, .${s["viewer-btn"]}`)) closeViewer();
		}, { signal });

		// Escape: mismo fundido que los botones.
		dialog.addEventListener("cancel", (event) => {
			event.preventDefault();
			closeViewer();
		}, { signal });

		dialog.addEventListener("keydown", (event) => {
			// Con la tecla mantenida, las fotos pasan sin animación (evita el parpadeo).
			if (event.key === "ArrowRight") show(current + 1, !event.repeat, "next");
			else if (event.key === "ArrowLeft") show(current - 1, !event.repeat, "prev");
		}, { signal });

		// Deslizar con el dedo para pasar de foto.
		let startX = 0;
		let startY = 0;
		dialog.addEventListener("touchstart", (event) => {
			startX = event.touches[0].clientX;
			startY = event.touches[0].clientY;
		}, { passive: true, signal });
		dialog.addEventListener("touchend", (event) => {
			const dx = event.changedTouches[0].clientX - startX;
			const dy = event.changedTouches[0].clientY - startY;
			if (thumbs.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
				show(current + (dx < 0 ? 1 : -1), true, dx < 0 ? "next" : "prev");
			}
		}, { signal });

		return () => controller.abort();
	}, []);

	return (
		<dialog ref={ref} className={s["album-viewer"]} aria-label={label} data-photo-of={photoOf}>
			{children}
		</dialog>
	);
}
