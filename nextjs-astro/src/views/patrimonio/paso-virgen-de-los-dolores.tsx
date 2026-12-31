import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export const pasoVirgenPath = "/patrimonio/artistico/paso-virgen-de-los-dolores";

export function pasoVirgenMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.pasoVirgen;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: pasoVirgenPath, locale, image: "palioNoche" as const };
}

export default function PasoVirgenPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.pasoVirgen;
	return (
		<ContentPage {...pasoVirgenMeta(locale)} eyebrow={page.eyebrow} lead={page.lead} heroImage="palioNoche">
			<ProseSection title={page.historyTitle} paragraphs={page.historyParagraphs} />
			<ProseSection title={page.stateTitle}>
				<FactList locale={locale} items={page.facts} />
			</ProseSection>
			<Figure image="palioPuerta" locale={locale} class="max-w-3xl" />
			<section aria-label={page.galleryTitle} className="space-y-6">
				<h2 className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{page.galleryTitle}</h2>
				<ImageGallery images={["pasoVirgen1935", "pasoVirgen1957", "pasoVirgen1982", "palio1989", "pasoVirgen2006"]} locale={locale} />
			</section>
		</ContentPage>
	);
}
