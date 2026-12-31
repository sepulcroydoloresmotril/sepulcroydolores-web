import Link from "next/link";
import type { NavLink } from "@/data/navigation";
import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import s from "./SectionNav.module.css";

interface Props {
	items: NavLink[];
	locale: Locale;
	className?: string;
	/** Apartados mínimos para mostrar el menú (por defecto 2). */
	minItems?: number;
	/** Ruta actual tal como se sirve (equivale a Astro.url.pathname, con /en en inglés). */
	currentPath?: string;
}

const base = "block rounded-full border px-4 py-2 font-lato text-sm leading-5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent lg:rounded-none lg:border-0 lg:border-l-2 lg:py-2 lg:pl-4 lg:-ml-px";
const idle = "border-brand-black/20 text-brand-black/75 hover:border-brand-accent hover:text-brand-accent dark:border-brand-pearl/25 dark:text-brand-pearl/75 dark:hover:text-brand-accent lg:border-transparent lg:hover:border-brand-accent";
const active = "border-brand-red bg-brand-red font-bold text-brand-pearl lg:bg-transparent lg:border-brand-red lg:text-brand-accent ";

/** Enlace: ancla de la propia página con <a>, resto con <Link>. */
function NavAnchor({ href, ...rest }: { href: string; className: string; "aria-current"?: "page"; children: React.ReactNode }) {
	return href.startsWith("#") ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;
}

export default function SectionNav({ items, locale, className = "", minItems = 2, currentPath = "" }: Props) {
	const t = getTranslations(locale);

	// La página actual ya está identificada por el título y las migas de pan.
	// Los enlaces a apartados o filtros de esa página siguen siendo navegación útil.
	const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
	const current = normalizePath(currentPath);
	const excludeCurrentPage = (links: NavLink[]): NavLink[] => links
		.filter((item) => item.href.startsWith("#") || item.href.includes("?") || item.href.includes("#") || normalizePath(item.href) !== current)
		.map((item) => ({ ...item, children: item.children ? excludeCurrentPage(item.children) : undefined }));
	const shown = excludeCurrentPage(items);

	// Los grupos (con subapartados) se pliegan como acordeón: solo uno abierto a la vez.
	const firstGroup = shown.findIndex((item) => item.children?.length);

	if (!(shown.length >= minItems)) return null;
	return (
		<nav aria-label={t.nav.sectionNav} className={cx("section-nav", s.sectionNav, className)}>
			<p className="mb-3 hidden font-lato text-[0.65rem] font-bold uppercase tracking-[0.22em] text-brand-accent lg:block">{t.nav.sectionNav}</p>
			<ul className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:px-0 lg:pb-0">
				{shown.map((item, index) =>
					item.children?.length ? (
						<li key={`${item.href}-${index}`} className="shrink-0">
							{/* Móvil: el grupo es una pastilla que lleva a su primer subapartado. */}
							<NavAnchor href={item.href} className={cx(base, idle, "lg:hidden")}>{item.label}</NavAnchor>
							{/* Escritorio: acordeón con los subapartados. */}
							<details name="section-nav-groups" open={index === firstGroup} className={cx("section-group", s.sectionGroup, "hidden lg:block")}>
								<summary className={cx(base, idle, "flex cursor-pointer list-none items-center justify-between gap-3 font-bold")}>
									{item.label}
									<svg className={cx("section-chevron", s.sectionChevron, "h-3 w-3 shrink-0 transition-transform duration-300")} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
										<path d="M3 4.5 6 7.5 9 4.5" />
									</svg>
								</summary>
								<ul className="list-none pb-2 pl-0">
									{item.children.map((child, childIndex) => (
										<li key={`${child.href}-${childIndex}`}>
											<NavAnchor
												href={child.href}
												aria-current={child.current ? "page" : undefined}
												className={cx(base, child.current ? active : idle, "lg:py-1.5 lg:pl-8 lg:text-[0.8125rem]")}
											>
												{child.label}
											</NavAnchor>
										</li>
									))}
								</ul>
							</details>
						</li>
					) : (
						<li key={`${item.href}-${index}`} className="shrink-0">
							<NavAnchor href={item.href} aria-current={item.current ? "page" : undefined} className={cx(base, item.current ? active : idle)}>
								{item.label}
							</NavAnchor>
						</li>
					),
				)}
			</ul>
		</nav>
	);
}
