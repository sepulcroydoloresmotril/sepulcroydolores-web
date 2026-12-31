import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import CardGrid from "@/components/page/CardGrid";
import { getTranslations, type Locale } from "@/lib/i18n";

export function historiaMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.index;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia", locale, image: "iglesiaMayorExterior" });
}

export default function HistoriaIndex({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.index;
	const nav = getTranslations(locale).nav.labels;
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="iglesiaMayorExterior"
			image="iglesiaMayorExterior"
		>
			<ProseSection id="resumen" title={page.summary.title} paragraphs={page.summary.paragraphs} />
			<Figure image="primeraSalidaYacente1948" locale={locale} className="max-w-3xl" />
			<section aria-labelledby="recorre">
				<h2 id="recorre" className="mb-6 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{page.explore.title}</h2>
				<CardGrid
					locale={locale}
					items={[
						{ title: nav.historiaHerencia, summary: page.explore.cards.herencia, href: "/cofradia/historia/herencia-devocional", image: "exordioEscolanoPortada1671" },
						{ title: nav.historiaBelluga, summary: page.explore.cards.belluga, href: "/cofradia/historia/cardenal-belluga", image: "retratoBelluga1762" },
						{ title: nav.historiaFundacion, summary: page.explore.cards.fundacion, href: "/cofradia/historia/fundacion", image: "salidaProcesional1935" },
						{ title: nav.historiaActualidad, summary: page.explore.cards.actualidad, href: "/cofradia/historia/actualidad", image: "viernesSanto1982" },
						{ title: nav.historiaCronologia, summary: page.explore.cards.cronologia, href: "/cofradia/historia/cronologia", image: "iglesiaMayorLinterna1930" },
						{ title: nav.historiaAniversarios, summary: page.explore.cards.aniversarios, href: "/cofradia/historia/aniversarios", image: "placa2010" },
					]}
				/>
			</section>
		</ContentPage>
	);
}
