import { Fragment } from "react";
import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

const path = "/cultos/tercer-domingo";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.tercerDomingo;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "cultosMensuales" });
}

export default function TercerDomingo({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).cultos.tercerDomingo;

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
			heroImage="cultosMensuales"
			image="cultosMensuales"
		>
			{page.sections.map((section) => (
				<Fragment key={section.id}>
					<ProseSection id={section.id} title={section.title} paragraphs={section.paragraphs}>
						{section.id === "hora-santa-joven" && (
							<p><Link href={localizedPath("/cofradia/grupo-joven", locale)}>{page.groupLink} →</Link></p>
						)}
					</ProseSection>
					{section.id === "hora-santa-joven" && (
						<>
							<ImageGallery images={["horaSantaRetablo", "horaSantaCuaresma", "horaSantaVelas", "horaSantaCustodia"]} locale={locale} />
							<ImageGallery images={["claustral2026Altar", "claustral2026Custodia", "claustral2026Jovenes"]} locale={locale} />
						</>
					)}
				</Fragment>
			))}
			{isLxxvVisible() && <ProseSection id="corona-dolorosa" title={page.lxxvCorona.title} paragraphs={page.lxxvCorona.paragraphs} />}
		</ContentPage>
	);
}
