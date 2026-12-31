import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import AlbumGallery from "@/components/page/AlbumGallery";
import { formatAlbumDate, getAlbums, type Album } from "@/data/galeria";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export function albumMetadata(album: Album, locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const t = translations.actualidad.galeria;
	return contentPageMetadata({
		title: album.title[locale],
		metaTitle: `${album.title[locale]} | ${translations.nav.labels.galeria}`,
		description: album.description?.[locale] ?? t.meta.description,
		keywords: t.meta.keywords,
		path: `/actualidad/galeria/${album.id}`,
		locale,
		image: album.cover,
	});
}

interface Props {
	album: Album;
	locale: Locale;
}

export default function GaleriaAlbum({ album, locale }: Props) {
	const translations = getTranslations(locale);
	const t = translations.actualidad.galeria;
	const path = `/actualidad/galeria/${album.id}`;
	const eyebrow = [formatAlbumDate(album.date, locale), `${album.images.length} ${t.photos}`].filter(Boolean).join(" · ");

	// Álbum anterior y siguiente, en el orden de la galería.
	const albums = getAlbums();
	const index = albums.findIndex((item) => item.id === album.id);
	const previous = index > 0 ? albums[index - 1] : undefined;
	const next = index < albums.length - 1 ? albums[index + 1] : undefined;
	const albumHref = (item: Album) => localizedPath(`/actualidad/galeria/${item.id}`, locale);
	const navLink = "group flex flex-col gap-1 border-t border-line pt-4 !no-underline transition-colors hover:border-brand-accent";

	return (
		<ContentPage
			title={album.title[locale]}
			metaTitle={`${album.title[locale]} | ${translations.nav.labels.galeria}`}
			description={album.description?.[locale] ?? t.meta.description}
			keywords={t.meta.keywords}
			path={path}
			locale={locale}
			image={album.cover}
			heroImage={album.cover}
			eyebrow={eyebrow}
			lead={album.description?.[locale]}
			breadcrumbs={[
				{ label: translations.nav.labels.home, href: localizedPath("/", locale) },
				{ label: translations.nav.labels.actualidad, href: localizedPath("/actualidad", locale) },
				{ label: translations.nav.labels.galeria, href: localizedPath("/actualidad/galeria", locale) },
				{ label: album.title[locale], href: localizedPath(path, locale), current: true },
			]}
			sectionNav={[]}
		>
			{album.externalUrl && (
				<p className="font-lato text-sm">
					<a className="font-bold text-brand-accent" href={album.externalUrl} target="_blank" rel="noopener">{t.externalLink} →</a>
				</p>
			)}

			<AlbumGallery images={album.images} locale={locale} />

			<nav aria-label={translations.nav.labels.galeria} className="grid gap-6 sm:grid-cols-2">
				{previous ? (
					<Link className={navLink} href={albumHref(previous)} rel="prev">
						<span className="font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">← {t.previousAlbum}</span>
						<span className="font-garamond text-xl font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl">{previous.title[locale]}</span>
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link className={`${navLink} sm:text-right`} href={albumHref(next)} rel="next">
						<span className="font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">{t.nextAlbum} →</span>
						<span className="font-garamond text-xl font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl">{next.title[locale]}</span>
					</Link>
				)}
			</nav>

			<p className="font-lato text-sm">
				<Link className="font-bold text-brand-accent" href={localizedPath("/actualidad/galeria", locale)}>← {t.backToList}</Link>
			</p>
		</ContentPage>
	);
}
