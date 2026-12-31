import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { contentPageMetadata } from "@/components/page/ContentPage";
import ViernesSanto from "@/views/santo-entierro/viernes-santo";

export function generateMetadata(): Metadata {
	const page = getTranslations("en").santoEntierro.viernesSanto;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/santo-entierro/viernes-santo", locale: "en", image: "palioNoche" });
}

export default function Page() {
	return <ViernesSanto locale="en" />;
}
