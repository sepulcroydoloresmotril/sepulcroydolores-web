import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/cultos/dolores-15-septiembre";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.dolores15;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "dolorosaIllanesPrimeraSalida1952" });
}

export default function Dolores15Septiembre({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).cultos.dolores15;

	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path={path}
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="dolores15Rostro"
			heroPosition="center bottom"
			image="dolorosaIllanesPrimeraSalida1952"
		>
			{page.sections.map((section, index) => <ProseSection key={index} title={section.title} paragraphs={section.paragraphs} />)}
			<ImageGallery images={["dolores15Altar", "dolores15Perfil", "dolores15Incienso", "dolores15Besamanos"]} locale={locale} />
			<ProseSection title={locale === "en" ? "Historical images" : "Imágenes antiguas"}>
				<Figure image="doloresAltarAntiguo" locale={locale} class="max-w-xl" />
			</ProseSection>
		</ContentPage>
	);
}
