import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import Exposicion from "@/views/lxxv-aniversario/exposicion";

const locale = "es" as const;

export function generateMetadata(): Metadata {
	const t = getTranslations(locale).lxxv.exposicion;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/lxxv-aniversario/exposicion", locale, image: "capillaDoloresLienzoMater" });
}

export default function Page() {
	return <Exposicion locale={locale} />;
}
