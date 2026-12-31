import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import CardGrid from "@/components/page/CardGrid";
import ProseSection from "@/components/page/ProseSection";
import EventList from "./event-list";
import { getUpcomingEvents } from "@/data/agenda";
import { getLatestNews } from "@/data/news";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function actualidadMetadata(locale: Locale): Metadata {
	const t = getTranslations(locale).actualidad;
	return contentPageMetadata({
		title: getTranslations(locale).nav.labels.actualidad,
		metaTitle: t.index.meta.title,
		description: t.index.meta.description,
		keywords: t.index.meta.keywords,
		path: "/actualidad",
		locale,
		image: "pasoSepulcro2006",
	});
}

export default function ActualidadIndex({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	const labels = translations.nav.labels;
	const intl = locale === "en" ? "en-GB" : "es-ES";

	const upcoming = getUpcomingEvents(3);
	const latest = getLatestNews(3);
	const linkClass = "font-lato text-xs font-bold uppercase tracking-[0.16em] text-brand-accent";

	return (
		<ContentPage
			title={labels.actualidad}
			metaTitle={t.index.meta.title}
			description={t.index.meta.description}
			keywords={t.index.meta.keywords}
			path="/actualidad"
			locale={locale}
			eyebrow={t.index.eyebrow}
			lead={t.index.lead}
			heroImage="pasoSepulcro2006"
			image="pasoSepulcro2006"
		>
			<CardGrid
				locale={locale}
				columns={2}
				items={[
					{ title: labels.noticias, summary: t.index.cards.noticias, href: "/actualidad/noticias", image: "cartel2026Presentacion" },
					{ title: labels.agenda, summary: t.index.cards.agenda, href: "/actualidad/agenda", image: "viaCrucis2026Calle" },
					{ title: labels.publicaciones, summary: t.index.cards.publicaciones, href: "/actualidad/publicaciones", image: "revistaAlmeria1912" },
					{ title: labels.galeria, summary: t.index.cards.galeria, href: "/actualidad/galeria", image: "pasoVirgen2006" },
				]}
			/>

			<ProseSection id="proximos" title={t.index.upcomingTitle}>
				{upcoming.length > 0 ? <EventList events={upcoming} locale={locale} /> : <p>{t.index.upcomingEmpty}</p>}
				<p><Link className={linkClass} href={localizedPath("/actualidad/agenda", locale)}>{t.index.agendaLink} →</Link></p>
			</ProseSection>

			<ProseSection id="noticias" title={t.index.latestTitle}>
				{latest.length > 0 ? (
					<CardGrid
						locale={locale}
						items={latest.map((item) => ({
							title: item.title[locale],
							summary: item.summary[locale],
							href: `/actualidad/noticias/${item.slug}`,
							image: item.image,
							eyebrow: `${new Date(item.date).toLocaleDateString(intl, { dateStyle: "long", timeZone: "UTC" })} · ${t.categories[item.category]}`,
						}))}
					/>
				) : (
					<p>{t.index.latestEmpty}</p>
				)}
				<p><Link className={linkClass} href={localizedPath("/actualidad/noticias", locale)}>{t.index.newsLink} →</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
