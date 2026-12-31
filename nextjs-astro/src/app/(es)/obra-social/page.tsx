import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import ObraSocialIndex from "@/views/obra-social/index";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).obraSocial;
	const page = isLxxvVisible() ? t.index.lxxv : t.index.generic;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/obra-social", locale });
}

export default function Page() {
	return <ObraSocialIndex locale={locale} />;
}
