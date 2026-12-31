import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { contentPageMetadata } from "@/components/page/ContentPage";
import Carteles from "@/views/santo-entierro/carteles";

export function generateMetadata(): Metadata {
	const page = getTranslations("es").santoEntierro.carteles;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/santo-entierro/carteles", locale: "es" });
}

export default function Page() {
	return <Carteles locale="es" />;
}
