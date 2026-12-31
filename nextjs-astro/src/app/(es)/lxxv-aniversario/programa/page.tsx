import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Programa from "@/views/lxxv-aniversario/programa";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.programa;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/programa", locale, image: "altarBendicionDolorosa1952" });
}

export default function Page() {
	return <Programa locale={locale} />;
}
