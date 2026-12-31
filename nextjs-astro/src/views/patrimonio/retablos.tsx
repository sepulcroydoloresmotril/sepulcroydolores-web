import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export const retablosPath = "/patrimonio/artistico/retablos";

export function retablosMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.retablos;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: retablosPath, locale, image: "retabloAntiguaVirgen1935" as const };
}

export default function RetablosPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.retablos;
	return (
		<ContentPage heroImage="doloresRetablo" {...retablosMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection title={page.ligeroTitle} paragraphs={page.ligeroParagraphs} />
			<ImageGallery images={["doloresRetablo", "retabloUrnaAntiguo"]} locale={locale} />
			<ProseSection title={page.marmolTitle} paragraphs={page.marmolParagraphs} />
			<ImageGallery images={["bocetoCapilla", "obraCapilla"]} locale={locale} />
			<Figure image="capilla2005" locale={locale} class="max-w-3xl" />
			<section aria-labelledby="memoria" className="space-y-10">
				<ProseSection id="memoria" title={page.memoryTitle} paragraphs={[page.memoryIntro]} />
				<ProseSection title={page.virgenTitle} paragraphs={page.virgenParagraphs} level={3} />
				<ImageGallery images={["retabloAntiguaVirgen1935", "dolorosaAntiguaCandeleria"]} locale={locale} />
				<ProseSection title={page.capillaTitle} paragraphs={page.capillaParagraphs} level={3} />
				<ImageGallery images={["dibujoCapillaDolores1929", "capillaDoloresInterior"]} locale={locale} />
			</section>
		</ContentPage>
	);
}
