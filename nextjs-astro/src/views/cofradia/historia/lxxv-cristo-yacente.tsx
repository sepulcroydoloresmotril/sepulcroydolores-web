import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function yacenteMetadata(locale: Locale) {
	const page = getTranslations(locale).historia.yacente;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: "/cofradia/historia/aniversarios/lxxv-cristo-yacente", locale, image: "yacenteUrna2009" });
}

export default function LxxvCristoYacente({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).historia;
	const page = t.yacente;
	const confHref = localizedPath("/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024", locale);
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/cofradia/historia/aniversarios/lxxv-cristo-yacente"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="primeraSalidaYacente1948"
			image="yacenteUrna2009"
		>
			<ProseSection id="que-se-conmemoraba" title={page.meaning.title} paragraphs={page.meaning.paragraphs} />
			<ImageGallery images={["primeraSalidaYacente1948", "yacenteAntiguo1"]} locale={locale} />

			<ProseSection id="actos-2023" title={page.actos2023.title} paragraphs={page.actos2023.paragraphs} />

			<ProseSection id="conferencias" title={page.cierre.title} paragraphs={page.cierre.paragraphs}>
				<ul>
					{page.cierre.items.map((item, index) => <li key={index}>{item}</li>)}
				</ul>
				<p><Link href={confHref}>{page.cierre.link}</Link></p>
			</ProseSection>

		</ContentPage>
	);
}
