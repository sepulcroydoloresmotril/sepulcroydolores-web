import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export const pasoSepulcroPath = "/patrimonio/artistico/paso-santo-sepulcro";

export function pasoSepulcroMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.pasoSepulcro;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: pasoSepulcroPath, locale, image: "urnaPlata" as const };
}

export default function PasoSepulcroPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.pasoSepulcro;
	return (
		<ContentPage {...pasoSepulcroMeta(locale)} eyebrow={page.eyebrow} lead={page.lead} heroImage="urnaPlata">
			<ProseSection title={page.currentTitle} paragraphs={[page.currentIntro]}>
				<FactList locale={locale} items={page.facts} />
			</ProseSection>
			<Figure image="urnaDetalle" locale={locale} class="max-w-3xl" />
			<ProseSection title={page.historyTitle} paragraphs={page.historyParagraphs} />
			<section aria-label={page.galleryTitle} className="space-y-6">
				<h2 className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{page.galleryTitle}</h2>
				<ImageGallery images={["urna1957", "trono1959", "pasoSepulcro1959", "pasoSepulcro2006"]} locale={locale} />
				<Figure image="yacenteUrna2009" locale={locale} />
			</section>
		</ContentPage>
	);
}
