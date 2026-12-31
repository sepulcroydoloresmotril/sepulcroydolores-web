"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getLocale } from "@/lib/i18n";

/** Elige la vista del 404 según el idioma de la ruta (las dos llegan ya renderizadas desde el servidor). */
export default function GlobalNotFoundSwitch({ es, en }: { es: ReactNode; en: ReactNode }) {
	return getLocale(usePathname() ?? "/") === "en" ? en : es;
}
