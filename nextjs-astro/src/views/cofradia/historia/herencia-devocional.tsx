import Link from "next/link";
import NextChapter from "@/components/page/NextChapter";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import Callout from "@/components/page/Callout";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function herenciaMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.herencia;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/herencia-devocional", locale, image: "exordioEscolanoPortada1671" });
}

export default function HerenciaDevocional({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.herencia;
	const half = "(min-width: 1024px) 480px, 100vw";
	return (
		<ContentPage heroImage="exordioEscolanoPortada1671"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/herencia-devocional"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="exordioEscolanoPortada1671"
		>
			<ProseSection paragraphs={page.intro.paragraphs} />

			<ProseSection id="sacramento" title={page.sacramento.title} paragraphs={page.sacramento.paragraphs}>
				<p><Link href={localizedPath("/titulares/santisimo-sacramento", locale)}>{page.sacramento.link} →</Link></p>
			</ProseSection>
			<Figure image="iglesiaMayorExteriorAntes1938" locale={locale} className="max-w-3xl" />

			<ProseSection id="santo-entierro" title={page.entierro.title} paragraphs={page.entierro.paragraphs}>
				<Callout cite={page.entierro.quoteCite}>{page.entierro.quote}</Callout>
				{page.entierro.after.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
			</ProseSection>
			<Figure image="plantaIglesiaMayor1937" locale={locale} className="max-w-3xl" />

			<ProseSection id="servitas" title={page.servitas.title} paragraphs={page.servitas.p1} />
			<Figure image="retratoEscolano" locale={locale} className="max-w-md" />
			<ProseSection paragraphs={page.servitas.p2} />
			<div className="grid max-w-5xl gap-8 sm:grid-cols-2">
				<Figure image="exordioEscolanoPortada1671" locale={locale} sizes={half} />
				<Figure image="exordioEscolanoF85v" locale={locale} sizes={half} />
			</div>
			<ProseSection paragraphs={page.servitas.p3} />
			<Figure image="exordioEscolanoF117r" locale={locale} className="max-w-3xl" />

			<ProseSection id="siete-dolores" title={page.siete.title} paragraphs={page.siete.paragraphs}>
				<p><Link href={localizedPath("/cofradia/historia/cardenal-belluga", locale)}>{page.siete.link} →</Link></p>
			</ProseSection>
			<Figure image="revistaAlmeria1912" locale={locale} className="max-w-3xl" />

			<ProseSection id="caridad" title={page.caridad.title} paragraphs={page.caridad.paragraphs}>
				<p>
					{page.caridad.conferencePrefix}<Link href={localizedPath("/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024", locale)}>{page.caridad.conferenceLink}</Link>.
				</p>
			</ProseSection>

			<ProseSection id="judea" title={page.judea.title} paragraphs={page.judea.paragraphs} />
			<ProseSection id="1903-1930" title={page.siglo.title} paragraphs={page.siglo.paragraphs} />

			<ProseSection id="herederos" title={page.closing.title} paragraphs={page.closing.paragraphs} />
			<NextChapter href="/cofradia/historia/fundacion" title={page.closing.link} locale={locale} />
		</ContentPage>
	);
}
