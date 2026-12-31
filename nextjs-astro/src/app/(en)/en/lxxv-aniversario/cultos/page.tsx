import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Cultos from "@/views/lxxv-aniversario/cultos";

const locale = "en" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.cultos;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/cultos", locale, image: "altarBendicionDolorosa1952" });
}

export default function Page() {
	return <Cultos locale={locale} />;
}
