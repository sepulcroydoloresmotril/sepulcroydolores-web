import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export default function ProcesionOficial({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const page = translations.santoEntierro.procesion;
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/santo-entierro/procesion-oficial"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="urnaNoche"
			image="pasoSepulcro2006"
		>
			<ProseSection id="significado" title={page.significado.title} paragraphs={page.significado.paragraphs} />
			<ProseSection id="oficial" title={page.oficial.title} paragraphs={page.oficial.paragraphs}>
				<p>
					<Link href={localizedPath("/cofradia/historia/herencia-devocional", locale)}>{page.historiaLink} →</Link>
				</p>
			</ProseSection>
			<Figure image="pasoSepulcro1959" locale={locale} />
			<ProseSection id="hoy" title={page.hoy.title} paragraphs={page.hoy.paragraphs} />
			<ImageGallery images={["palioPuerta", "viernesSanto2010"]} locale={locale} />
		</ContentPage>
	);
}
