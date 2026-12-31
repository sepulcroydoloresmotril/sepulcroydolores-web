"use client";

import { usePathname } from "next/navigation";
import { getLocale, getTranslations } from "@/lib/i18n";

export default function NotFoundGlobal() {
	const locale = getLocale(usePathname() ?? "/");
	const copy = getTranslations(locale).notFound;
	return (
		<main id="contenido" className="surface-dark flex min-h-[100svh] items-center bg-brand-black text-brand-pearl">
			<div className="mx-auto max-w-site px-6">
				<p className="text-brand-accent">{copy.eyebrow}</p>
				<h1 className="font-garamond">{copy.title}</h1>
				<p>{copy.lead}</p>
			</div>
		</main>
	);
}
