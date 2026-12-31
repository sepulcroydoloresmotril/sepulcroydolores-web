/**
 * Galería editorial: rejilla adaptable de miniaturas con su proporción original y
 * visor modal para ver cada foto en grande con su pie y crédito.
 * Sin JavaScript, cada miniatura enlaza a la imagen grande.
 */
import type { CSSProperties } from "react";
import PhotoViewer from "./PhotoViewer";
import Thumb from "./Thumb";
import { largeSrc } from "./photoUtils";
import { images, type ImageKey } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import s from "./ImageGallery.module.css";

interface Props {
	images: ImageKey[];
	locale: Locale;
	/** Máximo de columnas, limitado también por el número de fotos. */
	columns?: 2 | 3;
	/** Rejilla para imágenes editoriales; mosaico para álbumes. */
	layout?: "grid" | "masonry" | "paired";
}

export default function ImageGallery({ images: keys, locale, columns = 3, layout = "grid" }: Props) {
	const t = getTranslations(locale).actualidad.galeria;

	const photos = keys.filter(isImageVisible).map((key) => {
		const entry = images[key];
		// Versión grande para el visor: nunca más que la resolución real.
		return { key, entry, large: largeSrc(entry.src) };
	});
	// En una sola fila, cada foto recibe ancho proporcional a su relación de aspecto.
	// Así comparten altura sin encajar verticales dentro de cajas horizontales.
	const proportionalColumns = photos.map(({ entry }) => `minmax(0, ${entry.src.width / entry.src.height}fr)`).join(" ");
	const tabletTemplate = photos.length <= 2 ? proportionalColumns : "repeat(2, minmax(0, 1fr))";
	const desktopTemplate = photos.length <= columns ? proportionalColumns : `repeat(${columns}, minmax(0, 1fr))`;

	if (photos.length === 0) return null;
	return (
		<div className="album-gallery" data-photo-gallery>
			<ul
				className={cx(s["album-grid"], "list-none p-0", { [s["photo-grid"]]: layout !== "masonry", [s["photo-paired"]]: layout === "paired" && photos.length === 3 })}
				style={
					{
						"--photo-columns": Math.min(columns, photos.length),
						"--photo-tablet-columns": Math.min(2, photos.length),
						"--photo-tablet-template": tabletTemplate,
						"--photo-desktop-template": desktopTemplate,
					} as CSSProperties
				}
			>
				{photos.map(({ key, entry, large }, index) => (
					<li key={key} className={s["album-item"]}>
						<figure className="m-0">
							<a
								href={large}
								className={`${s["album-thumb"]} album-thumb group block overflow-hidden bg-surface-2 !no-underline`}
								data-index={index}
								data-large={large}
								data-alt={entry.alt[locale]}
								data-caption={entry.caption[locale]}
								data-credit={entry.credit}
								aria-label={`${t.openPhoto}: ${entry.alt[locale]}`}
							>
								<Thumb entry={entry} alt={entry.alt[locale]} />
							</a>
							{(entry.caption[locale] || entry.credit) && (
								<figcaption className={`${s["album-caption"]} font-lato`}>
									<span aria-hidden="true" className={s["album-rule"]}></span>
									<span className="min-w-0">
										{entry.caption[locale] && <span className={`${s["album-text"]} text-brand-black/75 dark:text-brand-pearl/75`}>{entry.caption[locale]}</span>}
										{entry.credit && <span className={`${s["album-credit"]} text-muted`}>{entry.credit}</span>}
									</span>
								</figcaption>
							)}
						</figure>
					</li>
				))}
			</ul>

			<PhotoViewer locale={locale} count={photos.length} />
		</div>
	);
}
