import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { contentPageMetadata } from "@/components/page/ContentPage";
import ProcesionOficial from "@/views/santo-entierro/procesion-oficial";

export function generateMetadata(): Metadata {
	const page = getTranslations("es").santoEntierro.procesion;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/santo-entierro/procesion-oficial", locale: "es", image: "pasoSepulcro2006" });
}

export default function Page() {
	return <ProcesionOficial locale="es" />;
}
