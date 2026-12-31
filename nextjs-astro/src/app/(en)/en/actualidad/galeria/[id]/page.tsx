import type { Metadata } from "next";
import { getAlbum, getAlbums } from "@/data/galeria";
import GaleriaAlbum, { albumMetadata } from "@/views/actualidad/galeria-album";

// Id inexistente u oculto (LXXV apagado): 404 (Astro reescribía a /404).
export const dynamicParams = false;

export function generateStaticParams() {
	return getAlbums().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
	const album = getAlbum((await params).id);
	return album ? albumMetadata(album, "en") : {};
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
	const album = getAlbum((await params).id);
	if (!album) return null;
	return <GaleriaAlbum album={album} locale="en" />;
}
