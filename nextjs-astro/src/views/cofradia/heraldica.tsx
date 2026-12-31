import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import Gallery from "@/components/page/Gallery";
import Figure from "@/components/page/Figure";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.heraldica;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/heraldica", locale, image: "logoColor" });
}

export default function Heraldica({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.heraldica;
	return (
		<ContentPage heroImage="escudoCofradia"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/heraldica"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			image="logoColor"
		>
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
				<ProseSection id="escudo" title={t.emblem.title} paragraphs={t.emblem.paragraphs} />
				<Figure image="logoColor" locale={locale} sizes="(min-width: 1024px) 320px, 100vw" />
			</div>

			<Gallery images={["logoLeyenda", "logoUnaTinta", "logoContorno"]} locale={locale} />
			<Figure image="logoHorizontal" locale={locale} className="max-w-3xl" />

			<ProseSection id="insignias" title={t.standard.title} paragraphs={t.standard.paragraphs} />

			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
				<ProseSection id="medalla" title={t.medal.title} paragraphs={t.medal.paragraphs} />
				<Figure image="medallaHermanoHonor1961" locale={locale} sizes="(min-width: 1024px) 320px, 100vw" />
			</div>

			<ProseSection id="escudo-belluga" title={t.belluga.title} paragraphs={t.belluga.paragraphs}>
				<p><Link href={localizeHref("/cofradia/historia/cardenal-belluga", locale)}>{t.belluga.link} →</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
