import { filterLxxv } from "../../lib/lxxv";
import { generalNews } from "./general";
import { lxxvNews } from "./lxxv";
import type { NewsItem } from "./types";

export type { NewsItem, NewsCategory } from "./types";

/** Noticias visibles (respeta SHOW_LXXV_ANIVERSARIO), de la más reciente a la más antigua. */
export function getNews(): NewsItem[] {
	return filterLxxv([...generalNews, ...lxxvNews]).sort((a, b) => b.date.localeCompare(a.date));
}

/** Noticia destacada: la más reciente marcada con `featured`; si no hay ninguna, la última publicada. */
export function getFeaturedNews(): NewsItem | undefined {
	const all = getNews();
	return all.find((item) => item.featured) ?? all[0];
}

export function getLatestNews(n = 3): NewsItem[] {
	return getNews().slice(0, n);
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
	return getNews().find((item) => item.slug === slug);
}
