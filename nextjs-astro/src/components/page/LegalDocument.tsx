import ContentPage, { contentPageMetadata } from "./ContentPage";
import ProseSection from "./ProseSection";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

interface Props {
	doc: {
		meta: { title: string; description: string; keywords: string };
		eyebrow: string;
		lead: string;
		sections: { title: string; paragraphs: string[] }[];
	};
	path: string;
	locale: Locale;
}

/** Metadatos de la página: usar en `generateMetadata` de la ruta. */
export function legalDocumentMetadata({ doc, path, locale }: Props): Metadata {
	return contentPageMetadata({ title: doc.meta.title.split(" | ")[0], metaTitle: doc.meta.title, description: doc.meta.description, keywords: doc.meta.keywords, path, locale });
}

export default function LegalDocument({ doc, path, locale }: Props) {
	return (
		<ContentPage title={doc.meta.title.split(" | ")[0]} metaTitle={doc.meta.title} description={doc.meta.description} keywords={doc.meta.keywords} path={path} locale={locale} eyebrow={doc.eyebrow} lead={doc.lead} sectionNav={[]}>
			{doc.sections.map((section, index) => <ProseSection key={index} id={`s${index + 1}`} title={section.title} paragraphs={section.paragraphs} />)}
		</ContentPage>
	);
}
