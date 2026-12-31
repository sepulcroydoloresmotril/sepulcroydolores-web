import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export function bellugaMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.belluga;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/cardenal-belluga", locale, image: "retratoBelluga1762" });
}

export default function CardenalBelluga({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.belluga;
	return (
		<ContentPage heroImage="retratoBelluga1762"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/cardenal-belluga"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="retratoBelluga1762"
		>
			<ProseSection id="vida" title={page.vida.title} paragraphs={page.vida.paragraphs}>
				<p><Link href={`${localizedPath("/cofradia/historia/cardenal-belluga", locale)}#muerte`}>{page.vida.link} →</Link></p>
			</ProseSection>
			<ImageGallery images={["retratoBelluga1762", "grabadoBelluga"]} locale={locale} />

			<ProseSection id="escudo" title={page.escudo.title} paragraphs={page.escudo.paragraphs} />
			<ImageGallery images={["escudoBelluga", "lapidaBellugaEscudo"]} locale={locale} />

			<ProseSection id="capilla" title={page.capilla.title} paragraphs={page.capilla.paragraphs}>
				<p><Link href={localizedPath("/cofradia/sede-canonica/antigua-capilla-dolores", locale)}>{page.capilla.link}</Link></p>
			</ProseSection>

			<ProseSection id="pias-fundaciones" title={page.fundaciones.title} paragraphs={page.fundaciones.paragraphs} />
			<Figure image="planoFundacionesMotril" locale={locale} className="max-w-5xl" />
			<ImageGallery images={["planoFundacionesColegio", "planoFundacionesSeminario", "planoFundacionesMeson"]} locale={locale} />
			{isLxxvVisible() && (
				<ProseSection id="obra-social" title={page.obraSocial.title} paragraphs={page.obraSocial.paragraphs}>
					<p><Link href={localizedPath("/obra-social", locale)}>{page.obraSocial.link} →</Link></p>
				</ProseSection>
			)}
			<ProseSection id="stabat-mater" title={page.stabat.title} paragraphs={page.stabat.paragraphs} />

			<ProseSection id="muerte" title={page.muerte.title} paragraphs={page.muerte.paragraphs} />
			<Figure image="lapidaBelluga" locale={locale} className="max-w-3xl" />
			<ImageGallery images={["laudatioGaleotti1743", "oracionFunebreBelluga1743", "sermonExequiasBelluga1743", "oracionFunebreMurcia1743"]} locale={locale} />
			<Figure image="tumuloBelluga1743" locale={locale} className="max-w-sm" />
			<Figure image="monumentoBelluga" locale={locale} className="max-w-3xl" />

			<p className="max-w-3xl font-lato text-sm leading-6 text-brand-black/70 dark:text-brand-pearl/60">{page.sources}</p>
		</ContentPage>
	);
}
