import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ImagePlaceholder from "@/components/page/ImagePlaceholder";
import PartialLink from "@/components/transitions/PartialLink";
import { getNews, type NewsCategory, type NewsItem } from "@/data/news";
import { images } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { getTranslations, localizeHref, localizedPath, type Locale } from "@/lib/i18n";
import { sharedTransitionStyle } from "@/lib/sharedTransitionStyle";
import s from "./noticias.module.css";

export function noticiasMetadata(locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	return contentPageMetadata({
		title: translations.nav.labels.noticias,
		metaTitle: t.noticias.meta.title,
		description: t.noticias.meta.description,
		keywords: t.noticias.meta.keywords,
		path: "/actualidad/noticias",
		locale,
	});
}

interface Props {
	locale: Locale;
	searchParams: { categoria?: string | string[]; page?: string | string[] };
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default function Noticias({ locale, searchParams }: Props) {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	const intl = locale === "en" ? "en-GB" : "es-ES";

	const PAGE_SIZE = 10;
	const all = getNews();

	// Filtro por categoría (solo las que tienen noticias).
	const categories = [...new Set(all.map((item) => item.category))] as NewsCategory[];
	const requestedCategory = first(searchParams.categoria) ?? null;
	const active = categories.find((category) => category === requestedCategory);
	const filtered = active ? all.filter((item) => item.category === active) : all;

	// Destacada: la más reciente marcada con `featured` (o la última), solo en la portada sin filtro.
	const requestedPage = Number.parseInt(first(searchParams.page) ?? "1", 10);
	const featured = !active ? (all.find((item) => item.featured) ?? all[0]) : undefined;
	const rest = featured ? filtered.filter((item) => item !== featured) : filtered;
	const total = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
	const page = Number.isFinite(requestedPage) ? Math.min(Math.max(requestedPage, 1), total) : 1;
	const items = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
	const showFeatured = featured && page === 1;

	// Agrupación por año.
	const years = new Map<string, NewsItem[]>();
	for (const item of items) {
		const key = item.date.slice(0, 4);
		years.set(key, [...(years.get(key) ?? []), item]);
	}

	const base = localizedPath("/actualidad/noticias", locale);
	const href = (n: number, category = active) => {
		const params = new URLSearchParams();
		if (category) params.set("categoria", category);
		if (n > 1) params.set("page", String(n));
		const query = params.toString();
		return query ? `${base}?${query}` : base;
	};
	const detail = (item: NewsItem) => localizeHref(`/actualidad/noticias/${item.slug}`, locale);
	// Foto y título viajan a la cabecera del detalle (View Transitions).
	const shared = (item: NewsItem, part: "foto" | "titulo") => sharedTransitionStyle(`/actualidad/noticias/${item.slug}`, part);
	const longDate = (iso: string) => new Date(iso).toLocaleDateString(intl, { dateStyle: "long", timeZone: "UTC" });
	const day = (iso: string) => new Date(iso).toLocaleDateString(intl, { day: "numeric", timeZone: "UTC" });
	const month = (iso: string) => new Date(iso).toLocaleDateString(intl, { month: "short", timeZone: "UTC" }).replace(".", "");
	const picture = (item: NewsItem) => (item.image && isImageVisible(item.image) ? images[item.image] : undefined);

	const chip = (on: boolean) =>
		`inline-flex rounded-full border px-4 py-1.5 font-lato text-xs font-bold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
			on
				? "border-brand-red bg-brand-red text-brand-pearl"
				: "border-brand-black/20 text-brand-black hover:border-brand-accent dark:border-brand-pearl/25 dark:text-brand-pearl"
		}`;
	const pageLink = (on: boolean) =>
		`inline-flex min-w-10 justify-center border px-3 py-2 font-lato text-xs font-bold uppercase tracking-[0.14em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
			on
				? "border-brand-red bg-brand-red text-brand-pearl"
				: "border-brand-black/20 text-brand-black hover:border-brand-accent dark:border-brand-pearl/25 dark:text-brand-pearl"
		}`;
	const featuredImage = featured ? picture(featured) : undefined;
	// Menú lateral: destacada y años, no el título entero de la destacada.
	const sectionNav = [
		...(showFeatured ? [{ label: t.noticias.featured, href: "#destacada" }] : []),
		...[...years.keys()].map((year) => ({ label: year, href: `#anio-${year}` })),
	];

	return (
		<ContentPage
			heroImage="cartel2026Presentacion"
			title={translations.nav.labels.noticias}
			metaTitle={t.noticias.meta.title}
			description={t.noticias.meta.description}
			keywords={t.noticias.meta.keywords}
			path="/actualidad/noticias"
			locale={locale}
			eyebrow={t.noticias.eyebrow}
			lead={t.noticias.lead}
			sectionNav={sectionNav}
			keepSide
		>
			{all.length === 0 ? (
				<section className="max-w-3xl border border-dashed border-line-strong bg-surface px-6 py-10 text-center">
					<h2 className="font-garamond !normal-case !text-3xl font-semibold text-brand-black dark:text-brand-pearl">{t.noticias.emptyTitle}</h2>
					<p className="mx-auto mt-4 max-w-xl font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80">{t.noticias.emptyText}</p>
					<p className="mt-6">
						<Link className={chip(false)} href={localizedPath("/actualidad/agenda", locale)}>{translations.nav.labels.agenda} →</Link>
					</p>
				</section>
			) : (
				<>
					{categories.length > 1 && (
						<nav aria-label={t.noticias.filterLabel}>
							<ul className="flex list-none flex-wrap gap-2 p-0">
								<li><PartialLink href={href(1, undefined)} className={chip(!active)} aria-current={!active ? "true" : undefined}>{t.noticias.all}</PartialLink></li>
								{categories.map((category) => (
									<li key={category}>
										<PartialLink href={href(1, category)} className={chip(active === category)} aria-current={active === category ? "true" : undefined}>
											{t.categories[category]}
										</PartialLink>
									</li>
								))}
							</ul>
						</nav>
					)}

					{showFeatured && (
						<article id="destacada" className={`${s["news-featured"]} scroll-mt-32 border-t-2 border-brand-accent pt-8`}>
							<Link href={detail(featured)} className="group grid gap-6 !no-underline focus:outline-none md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10">
								{featuredImage && (
									<div className="justify-self-center overflow-hidden bg-surface-2 md:justify-self-start">
										<Image
											src={featuredImage.src}
											alt=""
											sizes="(min-width: 768px) 420px, 100vw"
											loading="eager"
											className="h-auto max-h-[26rem] w-auto max-w-full transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03] md:h-[22rem] md:max-h-none md:max-w-[28rem] md:object-cover"
											data-vt="card"
											style={shared(featured, "foto")}
										/>
									</div>
								)}
								<div className="flex flex-col justify-center">
									<p className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">{t.noticias.featured}</p>
									<h2 className="mt-3 font-garamond font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl !normal-case !text-3xl !leading-tight lg:!text-4xl" data-vt="card" style={shared(featured, "titulo")}>
										{featured.title[locale]}
									</h2>
									<p className="tabular mt-3 font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">
										<time dateTime={featured.date}>{longDate(featured.date)}</time> · {t.categories[featured.category]}
									</p>
									<p className="mt-4 font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80">{featured.summary[locale]}</p>
									<p className="mt-5 font-lato text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">{t.noticias.readMore} →</p>
								</div>
							</Link>
						</article>
					)}

					{items.length === 0 && !showFeatured ? (
						<p className="max-w-3xl font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80">{t.noticias.filteredEmpty}</p>
					) : (
						[...years.entries()].map(([year, list]) => (
							<section key={year} aria-labelledby={`anio-${year}`} className="max-w-4xl scroll-mt-32">
								<h2 id={`anio-${year}`} className="mb-2 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{year}</h2>
								<ul className="list-none divide-y divide-line border-y border-line p-0">
									{list.map((item) => {
										const entry = picture(item);
										return (
											<li key={item.slug}>
												<Link href={detail(item)} className={`${s["news-row"]} group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 py-6 !no-underline focus:outline-none sm:grid-cols-[4rem_minmax(0,1fr)_9rem] sm:gap-x-7`}>
													<time dateTime={item.date} className="tabular flex flex-col items-center border-r border-line pr-4 text-center leading-none sm:pr-5">
														<span className="font-garamond text-4xl font-semibold text-brand-gold">{day(item.date)}</span>
														<span className="mt-1.5 font-lato text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-gold">{month(item.date)}</span>
													</time>
													<div>
														<p className="font-lato text-xs font-bold uppercase tracking-[0.14em] text-brand-accent">{t.categories[item.category]}</p>
														<h3 className="mt-1.5 font-garamond font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl !normal-case !text-2xl !leading-tight" data-vt="card" style={shared(item, "titulo")}>{item.title[locale]}</h3>
														<p className="mt-2 font-lato text-sm leading-7 text-brand-black/75 dark:text-brand-pearl/75">{item.summary[locale]}</p>
													</div>
													{entry ? (
														<div className="hidden self-center justify-self-center overflow-hidden sm:block">
															<Image
																src={entry.src}
																alt=""
																sizes="144px"
																loading="lazy"
																className="block h-auto max-h-[8.5rem] w-auto max-w-full transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.05]"
																data-vt="card"
																style={shared(item, "foto")}
															/>
														</div>
													) : (
														<ImagePlaceholder class="hidden h-24 w-full self-center sm:grid" />
													)}
												</Link>
											</li>
										);
									})}
								</ul>
							</section>
						))
					)}

					{total > 1 && (
						<nav aria-label={t.noticias.pagination} className="flex flex-wrap items-center gap-2">
							{page > 1 && <PartialLink top className={pageLink(false)} href={href(page - 1)} rel="prev">← {t.noticias.previous}</PartialLink>}
							<ul className="flex list-none flex-wrap gap-2 p-0">
								{Array.from({ length: total }, (_, i) => i + 1).map((n) => (
									<li key={n}>
										<PartialLink
											top
											className={pageLink(n === page)}
											href={href(n)}
											aria-current={n === page ? "page" : undefined}
											aria-label={t.noticias.pageLabel.replace("{page}", String(n))}
										>
											{n}
										</PartialLink>
									</li>
								))}
							</ul>
							{page < total && <PartialLink top className={pageLink(false)} href={href(page + 1)} rel="next">{t.noticias.next} →</PartialLink>}
							<p className="ml-auto font-lato text-sm text-brand-black/70 dark:text-brand-pearl/70">
								{t.noticias.pageOf.replace("{page}", String(page)).replace("{total}", String(total))}
							</p>
						</nav>
					)}
				</>
			)}
		</ContentPage>
	);
}
