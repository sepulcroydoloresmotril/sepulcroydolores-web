import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import ImageGallery from "@/components/page/ImageGallery";
import Figure from "@/components/page/Figure";
import { getTranslations, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import { stabatMater } from "@/data/stabatMater";

const path = "/cultos/stabat-mater";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.stabatMater;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "stabat2026Rostro" });
}

export default function StabatMater({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).cultos.stabatMater;

	const translationLabel = locale === "en" ? "English translation" : "Traducción al español";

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
			heroImage="stabat2026Rostro"
			image="stabat2026Rostro"
		>
			<ProseSection id="origen" title={page.origin.title} paragraphs={page.origin.paragraphs} />
			<ProseSection id="recuperacion" title={page.recovery.title} paragraphs={page.recovery.paragraphs} />
			<ProseSection id="acto" title={page.act.title} paragraphs={page.act.paragraphs} />
			<ImageGallery images={["stabat2026Nave", "stabat2026Andas", "stabat2026Odysee", "stabat2026Cartel"]} locale={locale} />
			<ProseSection id="ayuntamiento" title={page.collaboration.title} paragraphs={page.collaboration.paragraphs} />
			<Figure image="stabat2018Concierto" locale={locale} class="max-w-3xl" />
			<ProseSection id="texto" title={page.text.title} paragraphs={page.text.paragraphs} />
			<section aria-label={page.text.title} className="max-w-4xl">
				<div className="hidden grid-cols-2 gap-10 border-b border-line pb-3 font-lato text-xs font-bold uppercase tracking-[0.2em] text-brand-accent sm:grid">
					<p>Latín</p>
					<p>{translationLabel}</p>
				</div>
				<ol className="list-none divide-y divide-brand-black/10 p-0 dark:divide-brand-pearl/10">
					{stabatMater.map((stanza, index) => (
						<li key={index} className="grid gap-2 py-5 sm:grid-cols-2 sm:gap-10">
							<p lang="la" className="whitespace-pre-line font-garamond text-xl italic leading-8 text-brand-black dark:text-brand-pearl">{stanza.la}</p>
							<p className="whitespace-pre-line font-lato text-base leading-7 text-brand-black/75 dark:text-brand-pearl/75">{locale === "en" ? stanza.en : stanza.es}</p>
						</li>
					))}
				</ol>
			</section>

			{isLxxvVisible() && <ProseSection id="xxv" title={page.lxxv.title} paragraphs={page.lxxv.paragraphs} />}
		</ContentPage>
	);
}
