import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";

interface Props {
	locale: Locale;
	/** Qué falta, p. ej. "horario de las misas". */
	missing?: string;
	/** Versión en línea (una etiqueta pequeña) en lugar de bloque. */
	inline?: boolean;
	className?: string;
}

export default function Pending({ locale, missing, inline = false, className = "" }: Props) {
	const t = getTranslations(locale);
	return inline ? (
		<span className={cx("pending-marker inline-block font-lato text-xs italic text-brand-accent", className)}>
			{t.common.pending}
			{missing ? `: ${missing}` : ""}
		</span>
	) : (
		<div role="note" className={cx("pending-block border-t border-line pt-3 font-lato", className)}>
			<p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">{t.common.pending}</p>
			{missing && (
				<p className="mt-1 text-sm leading-6 text-brand-black/70 dark:text-brand-pearl/70">
					{t.common.pendingMissing} {missing}
				</p>
			)}
		</div>
	);
}
