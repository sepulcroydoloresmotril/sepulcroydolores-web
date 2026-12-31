import ImageGallery from "@/components/page/ImageGallery";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/cultos/cuaresma";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.cuaresma;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "yacenteUrna2009" });
}

export default function Cuaresma({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).cultos.cuaresma;

	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path={path}
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="triduo2026"
			image="yacenteUrna2009"
		>
			<ProseSection title={page.sections[0].title} paragraphs={page.sections[0].paragraphs} />
			<ImageGallery images={["triduo2026Cenital", "triduo2026Altar", "triduo2026Cristo"]} locale={locale} />
			<ProseSection title={page.sections[1].title} paragraphs={page.sections[1].paragraphs} />
			<ImageGallery images={["viaCrucis2026", "viaCrucis2026Calle", "viaCrucis2026Acolitos", "viaCrucis2026Salida", "viaCrucis2026Detalle", "yacenteViaCrucis"]} locale={locale} />
			<ProseSection title={page.sections[2].title} paragraphs={page.sections[2].paragraphs} />
			<ImageGallery images={["cartel2026", "cartel2026Presentacion", "cartel2026Fotografia", "cartel2026Cuadro"]} locale={locale} />
			{page.sections.slice(3).map((section, index) => <ProseSection key={index} title={section.title} paragraphs={section.paragraphs} />)}
		</ContentPage>
	);
}
