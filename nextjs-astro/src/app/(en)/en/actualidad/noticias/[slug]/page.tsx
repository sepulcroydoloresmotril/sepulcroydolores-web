import type { Metadata } from "next";
import { getNews, getNewsBySlug } from "@/data/news";
import NoticiaDetalle, { noticiaMetadata } from "@/views/actualidad/noticia-detalle";

// Slug inexistente u oculto (LXXV apagado): 404 (Astro reescribía a /404).
export const dynamicParams = false;

export function generateStaticParams() {
	return getNews().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const item = getNewsBySlug((await params).slug);
	return item ? noticiaMetadata(item, "en") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
	const item = getNewsBySlug((await params).slug);
	if (!item) return null;
	return <NoticiaDetalle item={item} locale="en" />;
}
