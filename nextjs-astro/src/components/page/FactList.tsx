import Link from "next/link";
import { localizeHref, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import Pending from "./Pending";

export interface Fact {
	term: string;
	/** Si falta, se muestra "Pendiente de completar". */
	value?: string;
	/** Convierte el valor en enlace (ruta española o URL). */
	href?: string;
}

interface Props {
	items: Fact[];
	locale: Locale;
	className?: string;
}

export default function FactList({ items, locale, className = "" }: Props) {
	return (
		<dl className={cx("fact-list divide-y divide-brand-black/10 border-y border-line dark:divide-brand-pearl/10", className)}>
			{items.map((item, index) => {
				const href = item.href ? localizeHref(item.href, locale) : undefined;
				const linkClass = "text-brand-accent underline underline-offset-4 dark:text-brand-accent";
				return (
					<div key={`${item.term}-${index}`} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
						<dt className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">{item.term}</dt>
						<dd className="min-w-0 [overflow-wrap:anywhere] font-lato text-base leading-7 text-brand-black/85 dark:text-brand-pearl/85">
							{item.value === undefined ? (
								<Pending locale={locale} inline />
							) : href ? (
								href.startsWith("/") ? <Link href={href} className={linkClass}>{item.value}</Link> : <a href={href} className={linkClass}>{item.value}</a>
							) : (
								item.value
							)}
						</dd>
					</div>
				);
			})}
		</dl>
	);
}
