import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.dolores;
	return contentPageMetadata({ title: page.title, metaTitle: `${page.title} | ${t.title}`, description: page.summary, keywords: t.meta.keywords, path: "/cofradia/sede-canonica/antigua-capilla-dolores", locale, image: "iglesiaMayorLinterna1930" });
}

export default function AntiguaCapillaDolores({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.dolores;
	return (
		<ContentPage
			title={page.title}
			metaTitle={`${page.title} | ${t.title}`}
			description={page.summary}
			keywords={t.meta.keywords}
			path="/cofradia/sede-canonica/antigua-capilla-dolores"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={page.summary}
			heroImage="iglesiaMayorLinterna1930"
			image="iglesiaMayorLinterna1930"
		>
			<ProseSection id="capilla" title={page.capilla.title} paragraphs={page.capilla.paragraphs} />
			<Figure image="dibujoCapillaDolores1929" locale={locale} className="max-w-3xl" />
			<ProseSection id="interior" title={page.capilla.interior.title} paragraphs={page.capilla.interior.paragraphs} level={3} />
			<ImageGallery images={["capillaDoloresInterior", "capillaDoloresLienzoMater"]} locale={locale} />
			<Figure image="capillaDoloresReconstruccion" locale={locale} className="max-w-3xl" />
			<ProseSection paragraphs={[page.capilla.fin]} />
			<ImageGallery images={["iglesiaTrasExplosion1938", "crucero1938"]} locale={locale} />

			<ProseSection id="letran" title={page.letran.title} paragraphs={page.letran.paragraphs} />
			<Figure image="revistaAlmeria1912" locale={locale} className="max-w-3xl" />

			<ProseSection>
				<p><Link href={localizeHref("/cofradia/historia/cardenal-belluga", locale)}>{page.historyLink}</Link></p>
			</ProseSection>
			<p className="max-w-3xl font-lato text-sm leading-6 text-brand-black/70 dark:text-brand-pearl/60">{page.sources}</p>
		</ContentPage>
	);
}
