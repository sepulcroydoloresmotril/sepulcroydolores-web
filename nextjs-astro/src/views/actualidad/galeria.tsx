import type { Metadata } from "next";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import CardGrid from "@/components/page/CardGrid";
import ProseSection from "@/components/page/ProseSection";
import { formatAlbumDate, getAlbums } from "@/data/galeria";
import { getTranslations, type Locale } from "@/lib/i18n";
import GaleriaHashRedirect from "./galeria-hash-redirect";

export function galeriaMetadata(locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const t = translations.actualidad.galeria;
	return contentPageMetadata({
		title: translations.nav.labels.galeria,
		metaTitle: t.meta.title,
		description: t.meta.description,
		keywords: t.meta.keywords,
		path: "/actualidad/galeria",
		locale,
		image: "pasoVirgen2006",
	});
}

export default function GaleriaIndex({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.actualidad.galeria;
	const albums = getAlbums();

	return (
		<>
			<ContentPage
				heroImage="pasoVirgen2006"
				title={translations.nav.labels.galeria}
				metaTitle={t.meta.title}
				description={t.meta.description}
				keywords={t.meta.keywords}
				path="/actualidad/galeria"
				locale={locale}
				eyebrow={t.eyebrow}
				lead={t.lead}
				image="pasoVirgen2006"
			>
				<CardGrid
					locale={locale}
					items={albums.map((album) => ({
						title: album.title[locale],
						summary: album.description?.[locale],
						href: `/actualidad/galeria/${album.id}`,
						image: album.cover ?? album.images[0],
						eyebrow: [formatAlbumDate(album.date, locale), `${album.images.length} ${t.photos}`].filter(Boolean).join(" · "),
					}))}
				/>

			</ContentPage>
			<GaleriaHashRedirect ids={albums.map((album) => album.id)} />
		</>
	);
}
