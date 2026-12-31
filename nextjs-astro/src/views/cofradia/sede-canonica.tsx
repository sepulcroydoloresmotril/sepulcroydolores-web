import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import { getTranslations, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.sede;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/sede-canonica", locale, image: "iglesiaPlazaEspana" });
}

export default function SedeCanonica({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.sede;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/sede-canonica"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="iglesiaPlazaEspana"
			heroPosition="center center"
			image="iglesiaPlazaEspana"
		>
			<ProseSection title={t.intro.title} paragraphs={t.intro.paragraphs} />
			<CardGrid locale={locale} columns={2} items={[
				{ title: t.parish.title, summary: t.parish.summary, href: "/cofradia/sede-canonica/parroquia", image: "claustral2026Altar", position: "center 45%" },
				{ title: t.retablos.title, summary: t.retablos.summary, href: "/cofradia/sede-canonica/altar-y-capilla", image: "bocetoCapilla" },
				{ title: t.dolores.title, summary: t.dolores.summary, href: "/cofradia/sede-canonica/antigua-capilla-dolores", image: "iglesiaMayorLinterna1930" },
			]} />
		</ContentPage>
	);
}
