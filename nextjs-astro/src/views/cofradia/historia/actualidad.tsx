import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export function actualidadMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.actualidad;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/actualidad", locale, image: "pasoSepulcro2006" });
}

export default function Actualidad({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.actualidad;
	return (
		<ContentPage heroImage="viernesSanto1982"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/actualidad"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			image="pasoSepulcro2006"
		>
			<ProseSection id="consolidacion" title={page.consolidacion.title} paragraphs={page.consolidacion.paragraphs} />
			<ImageGallery images={["pasoVirgen1957", "medallaHermanoHonor1961"]} locale={locale} />

			<ImageGallery images={["urna1957", "grupo1958"]} locale={locale} />
			<ImageGallery images={["guardiaCivil1959", "trono1959"]} locale={locale} />
			<ProseSection id="crisis" title={page.crisis.title} paragraphs={page.crisis.paragraphs} />
			<Figure image="pasoSepulcroUrna1983" locale={locale} className="max-w-3xl" />
			<ImageGallery images={["viernesSanto1982", "dolores1985"]} locale={locale} />

			<ProseSection id="siglo-xxi" title={page.siglo21.title} paragraphs={page.siglo21.paragraphs} />
			<ImageGallery images={["capilla2005", "placa2010"]} locale={locale} />
			<Figure image="viernesSanto2010" locale={locale} className="max-w-3xl" />

			<ProseSection id="sacramental" title={page.sacramental.title} paragraphs={page.sacramental.paragraphs} />
			<Figure image="altarCorpus2026" locale={locale} className="max-w-xl" />
			<ProseSection id="casa-real" title={page.casaReal.title} paragraphs={page.casaReal.paragraphs} />

			<ProseSection id="vida-actual" title={page.cultos.title} paragraphs={page.cultos.paragraphs}>
				<p><Link href={localizedPath("/cultos", locale)}>{page.cultos.link}</Link></p>
			</ProseSection>

			{
				isLxxvVisible() && (
					<ProseSection id="lxxv" title={page.lxxv.title} paragraphs={page.lxxv.paragraphs}>
						<p><Link href={localizedPath("/lxxv-aniversario", locale)}>{page.lxxv.link}</Link></p>
					</ProseSection>
				)
			}
		</ContentPage>
	);
}
