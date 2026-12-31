import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import CardGrid from "@/components/page/CardGrid";
import Link from "next/link";
import type { ImageKey } from "@/data/images";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import MusicalPanels from "./musical-panels";

export const musicalPath = "/patrimonio/musical";

export function musicalMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.musical;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: musicalPath, locale };
}

export default function MusicalPage({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const page = translations.patrimonio.musical;
	const overviewId = "presentacion";

	/* La primera sale marcada solo para que el script copie el estilo "actual"; al cargar, sin marcha elegida, no queda ninguna marcada. */
	const sectionNav = page.marches.map((m, i) => ({ label: m.title, href: `#${m.slug}`, current: i === 0 || undefined }));
	const cards = page.marches.map((m) => ({
		title: m.title,
		eyebrow: `${page.marchLabel} · ${m.year}`,
		summary: m.composer,
		href: `#${m.slug}`,
	}));

	return (
		<ContentPage {...musicalMeta(locale)} eyebrow={page.eyebrow} lead={page.lead} sectionNav={sectionNav}>
			<div id={overviewId} data-panel="" className="space-y-14">
				<ProseSection title={page.marchesTitle} paragraphs={page.intro}>
					<p><Link href={localizeHref("/cultos/stabat-mater", locale)}>{page.stabatLink} →</Link></p>
					<CardGrid items={cards} locale={locale} columns={2} class="!mt-10" />
				</ProseSection>
			</div>

			{page.marches.map((m) => {
				const score = "score" in m && m.score ? (m.score as ImageKey) : undefined;
				return (
					<div key={m.slug} id={m.slug} data-panel="" className="space-y-14">
						<ProseSection title={m.title}>
							<p className="!mt-2 font-lato text-sm font-bold uppercase tracking-[0.16em] text-brand-accent">{page.marchLabel} · {m.year}</p>
							<FactList
								locale={locale}
								items={[
									{ term: page.labels.composer, value: m.composer },
									{ term: page.labels.year, value: m.year },
									...("arranger" in m ? [{ term: page.labels.arranger, value: m.arranger }] : []),
									{ term: page.labels.dedication, value: m.dedication },
								]}
							/>
							<p>{m.text}</p>
							{m.mediaUrl && (
								<p><a href={m.mediaUrl} target="_blank" rel="noopener">{page.mediaLink} <span className="sr-only">{translations.common.newTab}</span></a></p>
							)}
						</ProseSection>
						{score && <Figure image={score} locale={locale} />}
						{m.composerBio && <ProseSection title={page.aboutComposer} level={3} paragraphs={[m.composerBio]} />}
					</div>
				);
			})}
			<MusicalPanels />
		</ContentPage>
	);
}
