import Link from "next/link";
import type { NavLink } from "@/data/navigation";
import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";

interface Props {
	items: NavLink[];
	locale: Locale;
	/** Colores para fondo oscuro (cabecera de página). */
	onDark?: boolean;
	className?: string;
}

export default function Breadcrumbs({ items, locale, onDark = false, className = "" }: Props) {
	const t = getTranslations(locale);
	if (!(items.length > 1)) return null;
	return (
		<nav aria-label={t.nav.breadcrumbs} className={className}>
			<ol className={cx("flex flex-wrap items-center gap-x-2 gap-y-1 font-lato text-xs uppercase tracking-[0.14em]", onDark ? "text-brand-pearl/70" : "text-brand-black/70 dark:text-brand-pearl/60")}>
				{items.map((item, index) => (
					<li key={`${item.href}-${index}`} className="flex items-center gap-2">
						{index > 0 && <span aria-hidden="true" className="text-brand-accent">/</span>}
						{item.current ? (
							<span aria-current="page" className={cx("font-bold", onDark ? "text-brand-pearl" : "text-brand-black dark:text-brand-pearl")}>{item.label}</span>
						) : (
							<Link href={item.href} className="transition hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent">{item.label}</Link>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
