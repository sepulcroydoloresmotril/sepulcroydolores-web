import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import { getTranslations, type Locale } from "@/lib/i18n";

export function aniversariosMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.aniversarios;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/aniversarios", locale, image: "yacenteUrna2009" });
}

export default function Aniversarios({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.aniversarios;
	return (
		<ContentPage heroImage="placa2010"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/aniversarios"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="yacenteUrna2009"
		>
			<ProseSection id="efemerides" title={page.intro.title} paragraphs={page.intro.paragraphs} />
			<CardGrid
				locale={locale}
				columns={2}
				items={[
					{
						eyebrow: page.cards.yacente.eyebrow,
						title: page.cards.yacente.title,
						summary: page.cards.yacente.summary,
						href: "/cofradia/historia/aniversarios/lxxv-cristo-yacente",
						image: "primeraSalidaYacente1948",
					},
					{
						eyebrow: page.cards.dolores.eyebrow,
						title: page.cards.dolores.title,
						summary: page.cards.dolores.summary,
						href: "/lxxv-aniversario",
						image: "dolorosaIllanesPrimeraSalida1952",
						linkLxxv: true,
					},
				]}
			/>
		</ContentPage>
	);
}
