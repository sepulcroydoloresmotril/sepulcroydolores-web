import { isLxxvVisible } from "@/lib/lxxv";
import { cx } from "@/lib/cx";
import s from "./Timeline.module.css";

export interface TimelineItem {
	/** Fecha o periodo en texto: "1931", "30 de junio de 1947". */
	date: string;
	title: string;
	text?: string;
	/** Etiquetas temáticas (Santo Entierro, Cardenal Belluga…). */
	tags?: string[];
	lxxv?: boolean;
}

interface Props {
	items: TimelineItem[];
	className?: string;
}

export default function Timeline({ items, className = "" }: Props) {
	const shown = items.filter((item) => !item.lxxv || isLxxvVisible());
	return (
		<ol className={cx("timeline-list list-none space-y-8 border-l border-line-strong !pl-6 sm:!pl-8", className)}>
			{shown.map((item, index) => (
				<li key={`${item.date}-${index}`} className="relative list-none !pl-0">
					<span aria-hidden="true" className={cx("timeline-dot", s.timelineDot, "absolute top-1 h-3 w-3 rotate-45 bg-brand-accent ring-4 ring-brand-pearl dark:ring-brand-black")} />
					<p className="tabular font-garamond text-lg font-semibold leading-none text-brand-accent">{item.date}</p>
					{item.tags && item.tags.length > 0 && (
						<ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Etiquetas">
							{item.tags.map((tag) => (
								<li key={tag} className="rounded-full border border-line-strong px-2.5 py-0.5 font-lato text-[0.68rem] font-bold uppercase tracking-[0.12em] text-brand-black/70 dark:text-brand-pearl/75">{tag}</li>
							))}
						</ul>
					)}
					<h3 className="mt-2 font-garamond !text-2xl !normal-case !leading-tight font-semibold text-brand-black dark:text-brand-pearl">{item.title}</h3>
					{item.text && <p className="mt-2 font-lato text-sm leading-7 text-brand-black/70 dark:text-brand-pearl/70 sm:text-base">{item.text}</p>}
				</li>
			))}
		</ol>
	);
}
