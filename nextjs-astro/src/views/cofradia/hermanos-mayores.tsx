import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import ImageGallery from "@/components/page/ImageGallery";
import Timeline from "@/components/page/Timeline";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.hermanosMayores;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/junta-de-gobierno/hermanos-mayores", locale });
}

export default function HermanosMayores({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.hermanosMayores;
	return (
		<ContentPage heroImage="grupo1948"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/junta-de-gobierno/hermanos-mayores"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection id="alcance" title={t.intro.title} paragraphs={t.intro.paragraphs}>
				<p><Link href={localizeHref("/cofradia/titulos-y-honores", locale)}>{t.intro.honoursLink}</Link></p>
			</ProseSection>
			<ImageGallery images={["perezReina", "rubinoHerrera"]} locale={locale} />

			<section aria-labelledby="relacion" className="max-w-3xl">
				<h2 id="relacion" className="mb-6 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.listTitle}</h2>
				<Timeline items={t.items} />
			</section>
		</ContentPage>
	);
}
