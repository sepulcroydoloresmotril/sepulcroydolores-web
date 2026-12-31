"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import "./partialNav.css";
import { clearPending, partialNavState, setBusy } from "./partialNavState";

/**
 * Sustituye a `<a data-partial-link[="top"]>` de la web Astro (src/scripts/partialNav.ts).
 * Navega en cliente con el fundido normal, sin volver arriba (`scroll={false}`), con `aria-busy` en
 * `.page-surface` mientras carga. El fin de la navegación (foco en `[aria-current]`, scroll de `top`) lo
 * gestiona `PartialNavEvents`, que debe estar montado en el layout. Sin JS es un enlace normal.
 */
type Props = Omit<ComponentProps<typeof Link>, "href" | "scroll" | "data-partial-link"> & {
	href: string;
	/** Paginación: si el principio de `.page-surface` queda por encima de la pantalla, se lleva a la vista. */
	top?: boolean;
	children?: ReactNode;
};

export default function PartialLink({ href, top = false, onNavigate, children, ...rest }: Props) {
	return (
		<Link
			{...rest}
			href={href}
			scroll={false}
			data-partial-link={top ? "top" : ""}
			onNavigate={(event) => {
				onNavigate?.(event);
				const url = new URL(href, window.location.href);
				const target = url.pathname + url.search;
				// Mismo destino (p. ej. el filtro ya activo): no hay navegación que esperar.
				if (target === window.location.pathname + window.location.search) return;
				clearPending();
				partialNavState.pending = { scrollY: window.scrollY, toTop: top, target };
				setBusy(true);
				// Red de seguridad: no dejar la página atenuada si la navegación falla.
				partialNavState.timer = window.setTimeout(clearPending, 10000);
			}}
		>
			{children}
		</Link>
	);
}
