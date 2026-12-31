import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import Figure from "@/components/page/Figure";
import Timeline from "@/components/page/Timeline";
import type { ImageKey } from "@/data/images";
import { getTranslations, type Locale } from "@/lib/i18n";

export const artisticoPath = "/patrimonio/artistico";

export function artisticoMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.artistico;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: artisticoPath, locale };
}

export default function ArtisticoPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.artistico;
	const cards = page.cards.map((c) => ({ ...c, image: c.image as ImageKey | undefined }));
	return (
		<ContentPage heroImage="pasosInterior" {...artisticoMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection title={page.lossTitle} paragraphs={page.lossParagraphs} />
			<Figure image="plantaIglesiaMayor1937" locale={locale} />
			<ProseSection title={page.rebuildTitle} paragraphs={[page.rebuildLead]}>
				<Timeline items={page.timeline} />
			</ProseSection>
			<ProseSection title={page.cardsTitle}>
				<CardGrid items={cards} locale={locale} columns={2} />
			</ProseSection>
		</ContentPage>
	);
}
