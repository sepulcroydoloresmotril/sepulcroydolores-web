import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import type { ImageKey } from "@/data/images";
import { getTranslations, type Locale } from "@/lib/i18n";

export const archivoPath = "/patrimonio/archivo";

export function archivoMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.archivo;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: archivoPath, locale, image: "exordioEscolanoPortada1671" as const };
}

export default function ArchivoPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.archivo;
	return (
		<ContentPage heroImage="exordioEscolanoF117r" {...archivoMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection paragraphs={[page.intro]} />
			{page.docs.map((doc) => (
				<article key={doc.title} className="grid items-start gap-6 lg:grid-cols-2">
					<Figure image={doc.image as ImageKey} locale={locale} sizes="(min-width: 1024px) 480px, 100vw" />
					<ProseSection title={doc.title} paragraphs={[doc.text]} level={3} />
				</article>
			))}
		</ContentPage>
	);
}
