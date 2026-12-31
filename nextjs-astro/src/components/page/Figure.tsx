import type { CSSProperties } from "react";
import Image from "next/image";
import PhotoViewer from "./PhotoViewer";
import { isSvg as isSvgSrc, largeSrc } from "./photoUtils";
import { getTranslations } from "@/lib/i18n";
import { images, type ImageKey } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { cx } from "@/lib/cx";
import type { Locale } from "@/lib/i18n";
import s from "./Figure.module.css";

interface Props {
	/** Clave del registro src/data/images.ts. */
	image: ImageKey;
	locale: Locale;
	/** Sustituye al pie del registro. `false` oculta el pie. */
	caption?: string | false;
	/** Oculta el crédito pequeño (no recomendado salvo que ya aparezca en otro sitio). */
	hideCredit?: boolean;
	class?: string;
	/** Alias React de `class`. */
	className?: string;
	loading?: "lazy" | "eager";
	/** Atributo sizes; por defecto columna de lectura. */
	sizes?: string;
	/** Se acepta por compatibilidad con Astro; Next genera el srcset con sus propios anchos. */
	widths?: number[];
	/** Clase para la proporción, p. ej. "aspect-[4/5]"; sin ella respeta la proporción original. */
	aspect?: string;
	/** Clase object-position, p. ej. "object-top". */
	position?: string;
	/**
	 * inline (por defecto): la imagen no pasa de su tamaño real ni de una medida editorial
	 * (más estrecha si es vertical), con el pie al lado en las verticales.
	 * fill: ocupa la celda que le dé el contenedor (galerías, cuadrículas).
	 */
	size?: "inline" | "fill";
}

export default function Figure({
	image,
	locale,
	caption,
	hideCredit = false,
	class: classProp = "",
	className: classNameProp,
	loading = "lazy",
	sizes,
	aspect,
	position = "object-center",
	size = aspect ? "fill" : "inline",
}: Props) {
	const className = classNameProp ?? classProp;
	const viewerText = getTranslations(locale).actualidad.galeria;
	const visible = isImageVisible(image);
	const entry = images[image];
	const text = caption === undefined ? entry.caption[locale] : caption;
	const isSvg = isSvgSrc(entry.src);
	const large = largeSrc(entry.src);
	const ratio = entry.src.height / entry.src.width;
	const orientation = ratio > 1.08 ? "portrait" : ratio < 0.92 ? "landscape" : "square";

	/* Medida máxima: nunca más que la resolución real (evita ampliar fotos antiguas pequeñas). */
	/* Horizontales con el pie debajo; las panorámicas (muy alargadas) algo más anchas para no quedar bajas. */
	const editorialCap = orientation === "landscape" ? (ratio < 0.62 ? 36 : 32) : { portrait: 20, square: 24 }[orientation];
	const maxWidth = size === "inline" && !isSvg ? `min(${editorialCap}rem, ${entry.src.width}px)` : undefined;
	const defaultSizes = size === "inline" ? `(min-width: 768px) ${editorialCap * 16}px, 100vw` : "(min-width: 1024px) 720px, 100vw";
	const imgClass = ["block h-auto w-full", aspect ? `${aspect} object-cover ${position}` : ""].join(" ");
	const sideCaption = size === "inline" && !isSvg && orientation !== "landscape" && !!text;

	if (!visible) return null;
	return (
		<figure className={cx(s["figure-block"], "m-0", className)} data-orientation={orientation} data-photo-gallery>
			<div className={cx(s["fig-inner"], { [s["fig-side"]]: sideCaption })} style={maxWidth ? ({ "--fig-max": maxWidth } as CSSProperties) : undefined}>
				<a
					href={large}
					className={cx(s["fig-media"], "album-thumb block overflow-hidden rounded-[3px] bg-surface-2")}
					data-large={large}
					data-alt={entry.alt[locale]}
					data-caption={text || ""}
					data-credit={hideCredit ? "" : entry.credit}
					aria-label={`${viewerText.openPhoto}: ${entry.alt[locale]}`}
				>
					{isSvg ? (
						<Image src={entry.src} alt={entry.alt[locale]} loading={loading} className={imgClass} />
					) : (
						<picture>
							<Image src={entry.src} alt={entry.alt[locale]} sizes={sizes ?? defaultSizes} loading={loading} decoding="async" className={imgClass} />
						</picture>
					)}
				</a>
				{(text || !hideCredit) && (
					<figcaption className={cx(s["fig-caption"], "font-lato")}>
						<span aria-hidden="true" className={s["fig-rule"]}></span>
						<span className={s["fig-caption-body"]}>
							{text && <span className={cx(s["fig-text"], "text-brand-black/75 dark:text-brand-pearl/75")}>{text}</span>}
							{!hideCredit && <span className={cx(s["fig-credit"], "text-muted")}>{entry.credit}</span>}
						</span>
					</figcaption>
				)}
			</div>
			<PhotoViewer locale={locale} />
		</figure>
	);
}
