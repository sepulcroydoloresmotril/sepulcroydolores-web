import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import Memoria from "@/views/obra-social/memoria";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.memoria;
	const page = isLxxvVisible() ? t.lxxv : t.generic;
	return contentPageMetadata({ title: translations.nav.labels.memoria, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/obra-social/memoria", locale });
}

export default function Page() {
	return <Memoria locale={locale} />;
}
