"use client";

import { usePathname } from "next/navigation";

/** Ruta pedida tomada del navegador: para global-not-found, donde no hay cabecera x-requested-path. */
export default function RequestedPath() {
	const path = (usePathname() ?? "/").replace(/(.)\/+$/, "$1");
	let requested = path;
	try { requested = decodeURI(path); } catch { /* ruta mal codificada: se muestra tal cual */ }
	return <code className="bg-brand-black/80 px-2 py-1">{requested}</code>;
}
