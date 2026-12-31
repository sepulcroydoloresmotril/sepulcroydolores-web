import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import type { ImageKey } from "@/data/images";
import { getTranslations, type Locale } from "@/lib/i18n";

export const patrimonioPath = "/patrimonio";

export function patrimonioMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.entry;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: patrimonioPath, locale };
}

export default function PatrimonioPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.entry;
	const cards = page.cards.map((c) => ({ ...c, image: c.image as ImageKey | undefined }));
	return (
		<ContentPage heroImage="urnaDetalle" {...patrimonioMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection paragraphs={page.intro} />
			<CardGrid items={cards} locale={locale} columns={2} />
		</ContentPage>
	);
}
