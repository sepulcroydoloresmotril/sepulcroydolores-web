import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Formacion from "@/views/lxxv-aniversario/formacion";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.formacion;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/formacion", locale, image: "dolorosaIllanesPrimeraSalida1952" });
}

export default function Page() {
	return <Formacion locale={locale} />;
}
