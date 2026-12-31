import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import { getTranslations } from "@/lib/i18n";
import ContactoPage from "@/views/contacto/contacto";

export function generateMetadata(): Metadata {
	const t = getTranslations("en");
	return contentPageMetadata({ title: t.nav.labels.contacto, metaTitle: t.contacto.meta.title, description: t.contacto.meta.description, keywords: t.contacto.meta.keywords, path: "/contacto", locale: "en" });
}

export default function Page() {
	return <ContactoPage locale="en" />;
}
