import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, type Locale } from "@/lib/i18n";

export const ajuarPath = "/patrimonio/artistico/ajuar-y-enseres";

export function ajuarMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.ajuar;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: ajuarPath, locale, image: "doloresSalida" as const };
}

export default function AjuarPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.ajuar;
	return (
		<ContentPage heroImage="palioPuerta" {...ajuarMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection title={page.overviewTitle} paragraphs={page.overviewParagraphs} />
			<ProseSection title={page.survivorsTitle} paragraphs={[page.survivorsIntro]}>
				<ul className="list-disc space-y-2 pl-6">
					{page.survivors.map((item) => <li key={item}>{item}</li>)}
				</ul>
			</ProseSection>
			<section aria-labelledby="inventario" className="space-y-8">
				<ProseSection id="inventario" title={page.sectionsTitle} />
				{page.sections.map((s) => (
					<ProseSection key={s.title} title={s.title} paragraphs={s.paragraphs} level={3} />
				))}
			</section>
		</ContentPage>
	);
}
