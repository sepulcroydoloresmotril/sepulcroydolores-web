import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import { getTranslations, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.titulos;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/titulos-y-honores", locale });
}

export default function TitulosYHonores({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.titulos;
	return (
		<ContentPage heroImage="medallaHermanoHonor1961"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/titulos-y-honores"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection id="hermano-mayor-nato" title={t.nato.title} paragraphs={t.nato.paragraphs} />

			<ProseSection id="hermano-mayor-honorario" title={t.honorario.title} paragraphs={t.honorario.paragraphs} />

			<ProseSection id="ayuntamiento" title={t.ayuntamiento.title} paragraphs={t.ayuntamiento.paragraphs} />
			<ProseSection id="parrocos" title={t.parrocos.title} paragraphs={t.parrocos.paragraphs} />

			<ProseSection id="hermanos-de-honor" title={t.otros.title} paragraphs={t.otros.paragraphs}>
				<ul>
					{t.otros.items.map((item, i) => <li key={i}>{item}</li>)}
				</ul>
			</ProseSection>

			<div className="max-w-3xl">
				<Figure image="medallaHermanoHonor1961" locale={locale} />
			</div>

		</ContentPage>
	);
}
