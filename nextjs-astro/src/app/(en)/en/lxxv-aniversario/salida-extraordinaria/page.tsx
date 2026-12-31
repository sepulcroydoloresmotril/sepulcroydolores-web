import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import SalidaExtraordinaria from "@/views/lxxv-aniversario/salida-extraordinaria";

const locale = "en" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.salida;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/salida-extraordinaria", locale, image: "primeraSalidaDolorosa1952" });
}

export default function Page() {
	return <SalidaExtraordinaria locale={locale} />;
}
