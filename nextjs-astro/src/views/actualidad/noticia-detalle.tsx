import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import AlbumGallery from "@/components/page/AlbumGallery";
import ProseSection from "@/components/page/ProseSection";
import { getAlbum } from "@/data/galeria";
import { getNews, type NewsItem } from "@/data/news";
import { isImageVisible } from "@/lib/images";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function noticiaMetadata(item: NewsItem, locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	return contentPageMetadata({
		title: item.title[locale],
		metaTitle: `${item.title[locale]} | ${translations.nav.labels.noticias}`,
		description: item.summary[locale],
		keywords: `${t.categories[item.category]}, ${translations.nav.labels.noticias}`,
		path: `/actualidad/noticias/${item.slug}`,
		locale,
		image: item.image,
	});
}

interface Props {
	item: NewsItem;
	locale: Locale;
}

export default function NoticiaDetalle({ item, locale }: Props) {
	const translations = getTranslations(locale);
	const t = translations.actualidad;
	const intl = locale === "en" ? "en-GB" : "es-ES";
	const date = new Date(item.date).toLocaleDateString(intl, { dateStyle: "long", timeZone: "UTC" });
	const paragraphs = item.body?.[locale] ?? [item.summary[locale]];
	const path = `/actualidad/noticias/${item.slug}`;

	// Fotografías del acto: si el álbum es del mismo año que la noticia se muestra una selección;
	// si es un álbum general (p. ej. el Santo Entierro de varios años), solo el enlace.
	const PREVIEW = 6;
	const album = item.album ? getAlbum(item.album) : undefined;
	const albumPhotos = album ? album.images.filter(isImageVisible) : [];
	const albumOfThisAct = album?.date.startsWith(item.date.slice(0, 4)) ?? false;
	// La foto de cabecera ya se ve arriba: no se repite en la selección.
	const preview = albumOfThisAct ? albumPhotos.filter((key) => key !== item.image).slice(0, PREVIEW) : [];
	const albumHref = album ? localizedPath(`/actualidad/galeria/${album.id}`, locale) : undefined;
	const albumLabel = albumOfThisAct ? t.detalle.viewAlbum.replace("{n}", String(albumPhotos.length)) : t.detalle.relatedAlbum;

	// Noticia anterior (más antigua) y siguiente (más reciente).
	const news = getNews();
	const index = news.findIndex((entry) => entry.slug === item.slug);
	const previous = index >= 0 && index < news.length - 1 ? news[index + 1] : undefined;
	const next = index > 0 ? news[index - 1] : undefined;
	const newsHref = (entry: NewsItem) => localizedPath(`/actualidad/noticias/${entry.slug}`, locale);
	// Menú lateral: apartados de la propia noticia.
	const sectionNav = [
		{ label: t.detalle.newsSection, href: "#noticia" },
		...(album && albumPhotos.length > 0 ? [{ label: t.detalle.photosTitle, href: "#fotografias" }] : []),
		...(previous || next ? [{ label: t.detalle.moreNews, href: "#mas-noticias" }] : []),
	];
	const navLink = "group flex flex-col gap-1 border-t border-line pt-4 !no-underline transition-colors hover:border-brand-accent";

	return (
		<ContentPage
			title={item.title[locale]}
			metaTitle={`${item.title[locale]} | ${translations.nav.labels.noticias}`}
			description={item.summary[locale]}
			keywords={`${t.categories[item.category]}, ${translations.nav.labels.noticias}`}
			path={path}
			locale={locale}
			image={item.image}
			heroImage={item.image}
			eyebrow={`${date} · ${t.categories[item.category]}`}
			lead={item.summary[locale]}
			breadcrumbs={[
				{ label: translations.nav.labels.home, href: localizedPath("/", locale) },
				{ label: translations.nav.labels.actualidad, href: localizedPath("/actualidad", locale) },
				{ label: translations.nav.labels.noticias, href: localizedPath("/actualidad/noticias", locale) },
				{ label: item.title[locale], href: localizedPath(path, locale), current: true },
			]}
			sectionNav={sectionNav}
			keepSide
		>
			<ProseSection id="noticia" paragraphs={paragraphs} />

			{album && albumPhotos.length > 0 && (
				<section id="fotografias" aria-label={t.detalle.photosTitle} className="flex scroll-mt-32 flex-col gap-6">
					{preview.length > 0 && <template /> /* lugar del <script> del visor en Astro: cuenta para la separación */}
					{preview.length > 0 && (
						<>
							<h2 className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{t.detalle.photosTitle}</h2>
							<AlbumGallery images={preview} locale={locale} />
						</>
					)}
					<p className="font-lato text-sm">
						<Link className="font-bold text-brand-accent" href={albumHref!}>
							{albumLabel}: {album.title[locale]} →
						</Link>
					</p>
				</section>
			)}

			<nav id="mas-noticias" aria-label={t.detalle.moreNews} className="grid scroll-mt-32 gap-6 sm:grid-cols-2">
				{previous ? (
					<Link className={navLink} href={newsHref(previous)} rel="prev">
						<span className="font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">← {t.detalle.previousNews}</span>
						<span className="font-garamond text-xl font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl">{previous.title[locale]}</span>
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link className={`${navLink} sm:text-right`} href={newsHref(next)} rel="next">
						<span className="font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">{t.detalle.nextNews} →</span>
						<span className="font-garamond text-xl font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl">{next.title[locale]}</span>
					</Link>
				)}
			</nav>

			<p className="font-lato text-sm">
				<Link className="font-bold text-brand-accent" href={localizedPath("/actualidad/noticias", locale)}>← {t.detalle.backToList}</Link>
			</p>
		</ContentPage>
	);
}
