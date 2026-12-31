import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Colabora from "@/views/obra-social/colabora";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.colabora;
	return contentPageMetadata({ title: translations.nav.labels.colabora, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/obra-social/colabora", locale });
}

export default function Page() {
	return <Colabora locale={locale} />;
}
