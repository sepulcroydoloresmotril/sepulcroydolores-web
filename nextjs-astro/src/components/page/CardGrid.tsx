import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";
import { images, type ImageEntry, type ImageKey } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { isLxxvVisible } from "@/lib/lxxv";
import { isHiddenPath } from "@/lib/hiddenPages";
import { localizeHref, type Locale } from "@/lib/i18n";
import { sharedTransitionStyle } from "@/lib/sharedTransitionStyle";
import { cx } from "@/lib/cx";
import s from "./CardGrid.module.css";

export interface CardItem {
	title: string;
	summary?: string;
	/** Ruta española (se localiza sola) o URL externa. */
	href: string;
	/** Clave del registro de imágenes. */
	image?: ImageKey;
	/**
	 * Encuadre de la foto recortada: "top" (arriba), "center" (por defecto) o "bottom" (abajo).
	 * Admite también un valor CSS de object-position para afinar, p. ej. "center 75%".
	 */
	position?: "top" | "center" | "bottom" | (string & {});
	/** "contain": la imagen se ve entera, sin recortar (escudos, dibujos, carteles). */
	fit?: "cover" | "contain";
	/** Texto pequeño sobre el título (fecha, categoría…). */
	eyebrow?: string;
	/** Se oculta si SHOW_LXXV_ANIVERSARIO está apagada. */
	lxxv?: boolean;
	/** La tarjeta se muestra siempre, pero solo enlaza si SHOW_LXXV_ANIVERSARIO está activa. */
	linkLxxv?: boolean;
}

interface Props {
	items: CardItem[];
	locale: Locale;
	columns?: 2 | 3;
	class?: string;
	/** Proporción de la imagen; por defecto 16/10 centrada. */
	imageClass?: string;
}

const objectPosition = (position?: string) =>
	position ? ({ top: "center top", center: "center", bottom: "center bottom" } as Record<string, string>)[position] ?? position : undefined;

export default function CardGrid({ items, locale, columns = 3, class: className = "", imageClass = "aspect-[16/10] object-center" }: Props) {
	const shown = items.filter((item) => (!item.lxxv || isLxxvVisible()) && !isHiddenPath(item.href));
	const grid = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
	// Si alguna tarjeta de la rejilla lleva foto, las que no la tienen muestran el hueco con el escudo.
	const withPhotos = shown.some((item) => item.image && isImageVisible(item.image));
	// Proporción del hueco: la de las fotos (sin los object-*).
	const placeholderClass = imageClass.split(/\s+/).filter((c) => !c.startsWith("object-")).join(" ") + " w-full";

	if (shown.length === 0) return null;
	return (
		<ul className={cx("grid list-none gap-x-8 gap-y-10 p-0", grid, className)}>
			{shown.map((item) => {
				const entry: ImageEntry | undefined = item.image && isImageVisible(item.image) ? images[item.image] : undefined;
				const external = /^https?:\/\//.test(item.href);
				const linked = !item.linkLxxv || isLxxvVisible();
				// Foto y título viajan a la cabecera de la página enlazada (solo enlaces internos).
				const shared = linked && !external;
				const cardClass = cx(s.card, "group flex w-full flex-col !no-underline focus:outline-none");
				const content: ReactNode = (
					<>
						{!entry && withPhotos && (
							<div className="card-media overflow-hidden rounded-[3px]">
								<ImagePlaceholder class={placeholderClass} />
							</div>
						)}
						{entry && (
							<div className={cx("card-media overflow-hidden rounded-[3px]", (item.fit ?? entry.fit) === "contain" ? "bg-white" : "bg-surface-2")}>
								<picture className="block" data-vt="card" style={shared ? sharedTransitionStyle(item.href, "foto") : undefined}>
									<Image
										src={entry.src}
										alt=""
										sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
										loading="lazy"
										style={(item.position ?? entry.focus) ? { objectPosition: objectPosition(item.position ?? entry.focus) } : undefined}
										className={`${imageClass} w-full ${(item.fit ?? entry.fit) === "contain" ? "!object-contain p-4" : "object-cover"} transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.035]`}
									/>
								</picture>
							</div>
						)}
						<div className={cx("flex flex-1 flex-col border-t border-line pb-2 transition-colors duration-500 group-hover:border-brand-accent", entry || withPhotos ? "mt-4 pt-4" : "pt-5")}>
							<div className="flex items-start justify-between gap-4">
								<h3 className="font-garamond !text-2xl !normal-case !leading-tight font-semibold text-brand-black transition-colors group-hover:text-brand-accent dark:text-brand-pearl" data-vt="card" style={shared ? sharedTransitionStyle(item.href, "titulo") : undefined}>{item.title}</h3>
								{linked && (
									<svg className="mt-1.5 h-4 w-4 shrink-0 text-brand-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										{external ? <path d="M5 11 11 5M6 5h5v5" /> : <path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" />}
									</svg>
								)}
							</div>
							{item.eyebrow && <p className="tabular mt-1.5 font-lato text-xs font-bold uppercase tracking-[0.14em] text-muted">{item.eyebrow}</p>}
							{item.summary && <p className="mt-3 font-lato text-sm leading-7 text-brand-black/75 dark:text-brand-pearl/75">{item.summary}</p>}
						</div>
					</>
				);
				return (
					<li key={`${item.href}-${item.title}`} className="flex">
						{!linked ? (
							<div className={cardClass}>{content}</div>
						) : external ? (
							<a href={localizeHref(item.href, locale)} target="_blank" rel="noopener" className={cardClass}>{content}</a>
						) : (
							<Link href={localizeHref(item.href, locale)} className={cardClass}>{content}</Link>
						)}
					</li>
				);
			})}
		</ul>
	);
}
