import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import LinksPage from "@/views/links/links";

export function generateMetadata(): Metadata {
	const t = getTranslations("en");
	return contentPageMetadata({ title: t.links.title, metaTitle: t.links.meta.title, description: t.links.meta.description, keywords: t.links.meta.keywords, path: "/links", locale: "en" });
}

export default function Page() {
	return <LinksPage locale="en" />;
}
