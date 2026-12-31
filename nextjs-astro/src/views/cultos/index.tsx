import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Timeline from "@/components/page/Timeline";
import CardGrid from "@/components/page/CardGrid";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

const path = "/cultos";

export function metadata(locale: Locale) {
	const page = getTranslations(locale).cultos.calendario;
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: "iglesiaMayorExterior" });
}

const cards = [
	{ key: "tercerDomingo", href: "/cultos/tercer-domingo", image: "cultosMensuales" },
	{ key: "cuaresma", href: "/cultos/cuaresma", image: "triduo2026" },
	{ key: "stabatMater", href: "/cultos/stabat-mater", image: "stabat2026Rostro" },
	{ key: "dolores15", href: "/cultos/dolores-15-septiembre", image: "dolores15Rostro" },
	{ key: "corpus", href: "/cultos/corpus-christi", image: "corpusEntradaDetalle" },
] as const;

const buttonClass =
	"inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 font-lato text-sm font-bold uppercase tracking-[0.12em] !text-brand-pearl !no-underline transition hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2";

export default function Cultos({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const page = translations.cultos.calendario;
	const labels = translations.nav.labels;
	const items = cards.map(({ key, href, image }) => ({ title: labels[key], summary: page.cards[key], href, image }));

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
			heroImage="claustral2026Altar"
			image="iglesiaMayorExterior"
		>
			<ProseSection id="anio" title={page.timelineTitle} paragraphs={[page.timelineNote]}>
				<Timeline items={page.timeline} />
			</ProseSection>

			<ProseSection id="cultos" title={page.cardsTitle}>
				<CardGrid items={items} locale={locale} imageClass="aspect-[3/4] object-center" />
			</ProseSection>

			<ProseSection id="agenda" title={page.agenda.title} paragraphs={[page.agenda.text]}>
				<p>
					<Link href={localizedPath("/actualidad/agenda", locale)} className={buttonClass}>{page.agenda.link}</Link>
				</p>
			</ProseSection>

			{
				isLxxvVisible() && (
					<ProseSection id="aniversario" title={page.lxxv.title} paragraphs={[page.lxxv.text]}>
						<p>
							<Link href={localizedPath("/lxxv-aniversario/cultos", locale)}>{page.lxxv.link}</Link>
						</p>
					</ProseSection>
				)
			}
		</ContentPage>
	);
}
