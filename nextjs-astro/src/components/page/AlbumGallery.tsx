/**
 * Galería de un álbum: mosaico (masonry) de miniaturas con su proporción original y
 * visor modal para ver cada foto en grande con su pie y crédito.
 * Sin JavaScript, cada miniatura enlaza a la imagen grande.
 */
import PhotoViewer from "./PhotoViewer";
import Thumb from "./Thumb";
import { largeSrc } from "./photoUtils";
import { images, type ImageKey } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { getTranslations, type Locale } from "@/lib/i18n";
import s from "./AlbumGallery.module.css";

interface Props {
	images: ImageKey[];
	locale: Locale;
}

export default function AlbumGallery({ images: keys, locale }: Props) {
	const t = getTranslations(locale).actualidad.galeria;

	const photos = keys.filter(isImageVisible).map((key) => {
		const entry = images[key];
		// Versión grande para el visor: nunca más que la resolución real.
		return { key, entry, large: largeSrc(entry.src) };
	});

	if (photos.length === 0) return null;
	return (
		<div className="album-gallery" data-album-gallery>
			<ul className={`${s["album-grid"]} list-none p-0`}>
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
