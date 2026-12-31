import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { contentPageMetadata } from "@/components/page/ContentPage";
import SantoEntierro from "@/views/santo-entierro/index";

export function generateMetadata(): Metadata {
	const translations = getTranslations("es");
	const page = translations.santoEntierro.procesion;
	return contentPageMetadata({ title: translations.nav.labels.santoEntierro, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/santo-entierro", locale: "es", image: "pasoSepulcro2006" });
}

export default function Page() {
	return <SantoEntierro locale="es" />;
}
