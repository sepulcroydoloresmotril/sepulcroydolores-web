import { getTranslations, type Locale } from "@/lib/i18n";
import ViewerDialog from "./ViewerDialog";
import s from "./PhotoViewer.module.css";

interface Props {
	locale: Locale;
	count?: number;
}

export default function PhotoViewer({ locale, count = 1 }: Props) {
	const t = getTranslations(locale).actualidad.galeria;
	return (
		<ViewerDialog label={t.viewerLabel} photoOf={t.photoOf}>
			<div className={s["viewer-frame"]}>
				<button type="button" className={`${s["viewer-btn"]} ${s["viewer-close"]}`} data-close aria-label={t.closeViewer}>
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
				</button>
				<figure className={s["viewer-figure"]}>
					<div className={s["viewer-stage"]}>
						<img className={s["viewer-img"]} alt="" />
					</div>
					<figcaption className={`${s["viewer-caption"]} font-lato`}>
						<span aria-hidden="true" className={s["viewer-rule"]}></span>
						<span className="min-w-0">
							<span className={s["viewer-text"]}></span>
							<span className={s["viewer-credit"]}></span>
						</span>
						<span className={`${s["viewer-count"]} tabular`} aria-live="polite"></span>
					</figcaption>
				</figure>
				{count > 1 && (
					<>
						<button type="button" className={`${s["viewer-btn"]} ${s["viewer-nav"]} ${s["viewer-prev"]}`} data-step="-1" aria-label={t.previousPhoto}>
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
						</button>
						<button type="button" className={`${s["viewer-btn"]} ${s["viewer-nav"]} ${s["viewer-next"]}`} data-step="1" aria-label={t.nextPhoto}>
							<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
						</button>
					</>
				)}
			</div>
		</ViewerDialog>
	);
}
