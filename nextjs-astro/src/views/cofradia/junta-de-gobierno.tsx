import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import FactList from "@/components/page/FactList";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.junta;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/junta-de-gobierno", locale });
}

export default function JuntaDeGobierno({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.junta;
	const o = t.officers.items;
	const v = t.vocalias.items;
	return (
		<ContentPage heroImage="grupo1958"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/junta-de-gobierno"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection id="organizacion" title={t.intro.title} paragraphs={t.intro.paragraphs}>
				<p><Link href={localizeHref("/cofradia/titulos-y-honores", locale)}>{t.intro.honoursLink}</Link></p>
			</ProseSection>

			<section aria-labelledby="cargos" className="max-w-3xl">
				<h2 id="cargos" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.officers.title}</h2>
				<p className="mt-3 font-lato text-sm text-brand-black/70 dark:text-brand-pearl/70">{t.officers.note}</p>
				<FactList
					className="mt-6"
					locale={locale}
					items={[{ term: o.hermanoMayor }, { term: o.secretario }, { term: o.tesorero }, { term: o.consiliario }]}
				/>
			</section>

			<section aria-labelledby="vocalias" className="max-w-3xl">
				<h2 id="vocalias" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.vocalias.title}</h2>
				<p className="mt-5 font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80 sm:text-lg">{t.vocalias.paragraphs[0]}</p>
				<FactList className="mt-6" locale={locale} items={[{ term: v.caridad }, { term: v.formacion }, { term: v.juventud }, { term: v.otras }]} />
				<p className="mt-6 font-lato text-base">
					<Link className="text-brand-accent underline underline-offset-4 dark:text-brand-accent" href={localizeHref("/cofradia/junta-de-gobierno/hermanos-mayores", locale)}>{t.pastLink}</Link>
				</p>
			</section>
		</ContentPage>
	);
}
