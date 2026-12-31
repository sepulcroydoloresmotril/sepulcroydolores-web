import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.retablos;
	return contentPageMetadata({ title: page.title, metaTitle: `${page.title} | ${t.title}`, description: page.summary, keywords: t.meta.keywords, path: "/cofradia/sede-canonica/altar-y-capilla", locale, image: "bocetoCapilla" });
}

export default function AltarYCapilla({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.retablos;
	return (
		<ContentPage
			title={page.title}
			metaTitle={`${page.title} | ${t.title}`}
			description={page.summary}
			keywords={t.meta.keywords}
			path="/cofradia/sede-canonica/altar-y-capilla"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={page.summary}
			heroImage="bocetoCapilla"
			image="bocetoCapilla"
		>
			<ProseSection id="retablos" title={t.retablos.title} paragraphs={t.retablos.paragraphs} />
			<ImageGallery images={["doloresRetablo", "bocetoCapilla"]} locale={locale} />
		</ContentPage>
	);
}
