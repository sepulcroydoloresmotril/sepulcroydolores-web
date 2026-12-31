import NextChapter from "@/components/page/NextChapter";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export function fundacionMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.fundacion;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/fundacion", locale, image: "salidaProcesional1935" });
}

export default function Fundacion({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.fundacion;
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/fundacion"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="salidaProcesional1935"
			image="salidaProcesional1935"
		>
			<ProseSection id="fundacion-1931" title={page.fundacion.title} paragraphs={page.fundacion.paragraphs} />
			<Figure image="perezReina" locale={locale} className="max-w-xs" />
			<ProseSection id="salidas" title={page.salidas.title} paragraphs={page.salidas.paragraphs} />
			<ImageGallery images={["salidaProcesional1935", "pasoVirgen1935"]} locale={locale} />
			<ProseSection id="erigida" title={page.erigida.title} paragraphs={page.erigida.paragraphs} />
			<ImageGallery images={["salidaVirgen1935", "salidaCristo1935"]} locale={locale} />

			<ProseSection id="guerra" title={page.guerra.title} paragraphs={page.guerra.paragraphs} />
			<ImageGallery images={["iglesiaTrasExplosion1938", "causaGeneralPerdidas"]} locale={locale} />

			<ProseSection id="reorganizacion" title={page.reorganizacion.title} paragraphs={page.reorganizacion.paragraphs} />
			<Figure image="primeraSalidaYacente1948" locale={locale} className="max-w-3xl" />
			<ImageGallery images={["grupo1948", "escoltaRomana1950"]} locale={locale} />

			<ProseSection id="dolorosa-illanes" title={page.dolorosa.title} paragraphs={page.dolorosa.paragraphs} />
			<ImageGallery images={["altarBendicionDolorosa1952", "dolorosaIllanesPrimeraSalida1952"]} locale={locale} />
			<NextChapter href="/cofradia/historia/actualidad" title={page.dolorosa.link} locale={locale} />
		</ContentPage>
	);
}
