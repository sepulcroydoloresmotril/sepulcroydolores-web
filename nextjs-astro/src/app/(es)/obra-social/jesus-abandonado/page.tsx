import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import JesusAbandonado from "@/views/obra-social/jesus-abandonado";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.jesusAbandonado;
	return contentPageMetadata({ title: translations.nav.labels.jesusAbandonado, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/obra-social/jesus-abandonado", locale });
}

export default function Page() {
	return <JesusAbandonado locale={locale} />;
}
