import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Timeline from "@/components/page/Timeline";
import { getTranslations, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export function cronologiaMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.cronologia;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/cronologia", locale, image: "iglesiaMayorExterior" });
}

export default function Cronologia({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.cronologia;
	return (
		<ContentPage heroImage="iglesiaMayorLinterna1930"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/cronologia"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="iglesiaMayorExterior"
		>
			<section id="antecedentes" className="space-y-6">
				<ProseSection id="antecedentes-intro" title={page.heritage.title} paragraphs={[page.heritage.intro]} />
				<Timeline items={page.heritage.items} />
			</section>

			<section id="cofradia-actual" className="space-y-6">
				<ProseSection id="actual-intro" title={page.current.title} paragraphs={[page.current.intro]} />
				<Timeline items={page.current.items} />
			</section>

			{
				isLxxvVisible() && (
					<section id="lxxv" className="space-y-6">
						<ProseSection id="lxxv-intro" title={page.lxxv.title} paragraphs={[page.lxxv.intro]} />
						<Timeline items={page.lxxv.items.map((item) => ({ ...item, lxxv: true }))} />
					</section>
				)
			}
		</ContentPage>
	);
}
