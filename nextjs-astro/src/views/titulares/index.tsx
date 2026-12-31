import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/titulares";

function getPage(locale: Locale) {
	return getTranslations(locale).titulares.index;
}

export function metadata(locale: Locale) {
	const page = getPage(locale);
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "yacenteUrna2009" });
}

export default function TitularesIndex({ locale }: { locale: Locale }) {
	const page = getPage(locale);

	const items = [
		{ ...page.cards.sacramento, href: "/titulares/santisimo-sacramento", image: "custodiaDetalle" as const },
		{ ...page.cards.yacente, href: "/titulares/cristo-yacente", image: "yacenteEstudio1" as const },
		{ ...page.cards.dolores, href: "/titulares/virgen-de-los-dolores", image: "doloresEstudio1" as const },
		{ ...page.cards.caridad, href: "/titulares/maria-santisima-de-la-caridad", image: "caridadRostro" as const },
	];

	return (
		<ContentPage heroImage="triduo2026Altar"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path={path}
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="yacenteUrna2009"
		>
			<ProseSection title={page.intro.title} paragraphs={page.intro.paragraphs} />
			<CardGrid items={items} locale={locale} columns={2} />
		</ContentPage>
	);
}
