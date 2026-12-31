import type { Metadata } from "next";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import PartialLink from "@/components/transitions/PartialLink";
import EventList from "./event-list";
import { getAgenda, type AgendaCategory } from "@/data/agenda";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function agendaMetadata(locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	return contentPageMetadata({
		title: translations.nav.labels.agenda,
		metaTitle: t.agenda.meta.title,
		description: t.agenda.meta.description,
		keywords: t.agenda.meta.keywords,
		path: "/actualidad/agenda",
		locale,
	});
}

interface Props {
	locale: Locale;
	searchParams: { categoria?: string | string[] };
}

export default function Agenda({ locale, searchParams }: Props) {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	const intl = locale === "en" ? "en-GB" : "es-ES";

	const today = new Date().toISOString().slice(0, 10);
	const upcoming = getAgenda().filter((event) => (event.endDate ?? event.date) >= today);
	const categories = [...new Set(upcoming.map((event) => event.category))] as AgendaCategory[];
	const requested = Array.isArray(searchParams.categoria) ? searchParams.categoria[0] : searchParams.categoria;
	const active = categories.find((category) => category === requested);
	const shown = active ? upcoming.filter((event) => event.category === active) : upcoming;

	const months = new Map<string, typeof shown>();
	for (const event of shown) {
		const key = event.date.slice(0, 7);
		months.set(key, [...(months.get(key) ?? []), event]);
	}

	// Menú lateral: los meses agrupados por año (acordeón en escritorio).
	const monthName = (key: string) => {
		const name = new Date(`${key}-01`).toLocaleDateString(intl, { month: "long", timeZone: "UTC" });
		return name.charAt(0).toUpperCase() + name.slice(1);
	};
	const yearGroups = new Map<string, string[]>();
	for (const key of months.keys()) {
		const year = key.slice(0, 4);
		yearGroups.set(year, [...(yearGroups.get(year) ?? []), key]);
	}
	const sectionNav = [...yearGroups.entries()].map(([year, keys]) => ({
		label: year,
		href: `#mes-${keys[0]}`,
		children: keys.map((key) => ({ label: monthName(key), href: `#mes-${key}` })),
	}));

	const base = localizedPath("/actualidad/agenda", locale);
	const chip = (on: boolean) =>
		`inline-flex rounded-full border px-4 py-1.5 font-lato text-xs font-bold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
			on
				? "border-brand-red bg-brand-red text-brand-pearl"
				: "border-brand-black/20 text-brand-black hover:border-brand-accent dark:border-brand-pearl/25 dark:text-brand-pearl"
		}`;

	return (
		<ContentPage
			heroImage="viaCrucis2026Calle"
			title={translations.nav.labels.agenda}
			metaTitle={t.agenda.meta.title}
			description={t.agenda.meta.description}
			keywords={t.agenda.meta.keywords}
			path="/actualidad/agenda"
			locale={locale}
			eyebrow={t.agenda.eyebrow}
			lead={t.agenda.lead}
			sectionNav={sectionNav}
			keepSide
		>
			{categories.length > 1 && (
				<nav aria-label={t.agenda.filterLabel}>
					<ul className="flex list-none flex-wrap gap-2 p-0">
						<li><PartialLink href={base} className={chip(!active)} aria-current={!active ? "true" : undefined}>{t.agenda.all}</PartialLink></li>
						{categories.map((category) => (
							<li key={category}>
								<PartialLink href={`${base}?categoria=${category}`} className={chip(active === category)} aria-current={active === category ? "true" : undefined}>
									{t.categories[category]}
								</PartialLink>
							</li>
						))}
					</ul>
				</nav>
			)}

			{months.size === 0 ? (
				<p className="max-w-3xl font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80">{t.agenda.empty}</p>
			) : (
				[...months.entries()].map(([key, events]) => (
					<section key={key} aria-labelledby={`mes-${key}`} className="max-w-3xl">
						<h2 id={`mes-${key}`} className="mb-5 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight first-letter:uppercase">
							{new Date(`${key}-01`).toLocaleDateString(intl, { month: "long", year: "numeric", timeZone: "UTC" })}
						</h2>
						<EventList events={events} locale={locale} />
					</section>
				))
			)}
		</ContentPage>
	);
}
