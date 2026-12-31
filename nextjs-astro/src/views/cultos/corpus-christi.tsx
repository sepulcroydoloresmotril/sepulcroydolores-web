import Figure from "@/components/page/Figure";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/cultos/corpus-christi";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.corpus;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "corpusEntradaDetalle" });
}

export default function CorpusChristi({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).cultos.corpus;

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
			heroImage="corpusEntradaDetalle"
			image="corpusEntradaDetalle"
		>
			<ProseSection title={page.sections[0].title} paragraphs={page.sections[0].paragraphs} />
			<ProseSection title={page.sections[1].title} paragraphs={page.sections[1].paragraphs} />
			<div className="grid max-w-4xl gap-8 sm:grid-cols-2">
				<Figure image="custodiaTrono" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="custodiaEstudio" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="altarCorpus2026" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="altarCorpus2026Detalle" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="corpusMisa" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="corpusEntradaDetalle" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
				<Figure image="custodiaAdoracion" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[465]} />
				<Figure image="corpus2019" locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[378]} />
			</div>
			<ProseSection title={page.sections[2].title} paragraphs={page.sections[2].paragraphs} />
			<div className="grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
				<Figure image="espigas2026Salida" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				<Figure image="espigas2026Custodia" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				<Figure image="espigas2026Bacala" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				<Figure image="espigas2026Ermita" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				<Figure image="espigas2026Adoracion" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				<Figure image="espigas2026Regreso" locale={locale} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
			</div>
			<ProseSection title={page.sections[3].title} paragraphs={page.sections[3].paragraphs} />
			<Figure image="claustral2026" locale={locale} class="max-w-xl" />
		</ContentPage>
	);
}
