import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Conferencias from "@/views/lxxv-aniversario/conferencias";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.conferencias;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/conferencias", locale, image: "retratoBelluga1762" });
}

export default function Page() {
	return <Conferencias locale={locale} />;
}
