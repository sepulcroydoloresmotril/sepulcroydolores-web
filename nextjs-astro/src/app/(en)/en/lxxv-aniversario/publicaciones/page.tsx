import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Publicaciones from "@/views/lxxv-aniversario/publicaciones";

const locale = "en" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.publicaciones;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/publicaciones", locale, image: "illanesTrabajando1930" });
}

export default function Page() {
	return <Publicaciones locale={locale} />;
}
