import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import BecasAveMaria from "@/views/obra-social/becas-ave-maria";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.becas;
	return contentPageMetadata({ title: translations.nav.labels.becas, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/obra-social/becas-ave-maria", locale });
}

export default function Page() {
	return <BecasAveMaria locale={locale} />;
}
