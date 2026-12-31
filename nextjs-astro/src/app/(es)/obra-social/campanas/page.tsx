import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import Campanas from "@/views/obra-social/campanas";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.campanas;
	const page = isLxxvVisible() ? t.lxxv : t.generic;
	return contentPageMetadata({ title: translations.nav.labels.campanas, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/obra-social/campanas", locale });
}

export default function Page() {
	return <Campanas locale={locale} />;
}
