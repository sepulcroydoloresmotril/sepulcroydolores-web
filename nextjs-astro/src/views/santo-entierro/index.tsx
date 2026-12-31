import ContentPage from "@/components/page/ContentPage";
import CardGrid from "@/components/page/CardGrid";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function SantoEntierro({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const page = translations.santoEntierro.procesion;
	const labels = translations.nav.labels;
	const cards = [
		{ key: "santoEntierroProcesion", href: "/santo-entierro/procesion-oficial", image: "urnaNoche" },
		{ key: "viernesSanto", href: "/santo-entierro/viernes-santo", image: "palioNoche" },
		{ key: "carteles", href: "/santo-entierro/carteles", image: "cartel2026" },
	] as const;
	const items = cards.map((card) => ({
		title: labels[card.key],
		summary: page.more.cards[card.key],
		href: card.href,
		image: "image" in card ? card.image : undefined,
	}));
	return (
		<ContentPage
			title={labels.santoEntierro}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/santo-entierro"
			locale={locale}
			eyebrow={page.hubEyebrow}
			lead={page.lead}
			heroImage="urnaNoche"
			image="pasoSepulcro2006"
		>
			<ProseSection id="introduccion" paragraphs={page.intro} />
			<CardGrid items={items} locale={locale} />
		</ContentPage>
	);
}
