"use client";

import { useEffect } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { branding } from "@/data/siteImages";
import { ctaPaths, type NavItem } from "@/data/navigation";
import { localizedPath, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import "./Header.css";

export interface HeaderText {
	homeAria: string;
	brandFull: string;
	mainNav: string;
	showSubmenu: string;
	language: string;
	openMenu: string;
	closeMenu: string;
	themeDark: string;
	themeLight: string;
	join: string;
}

interface Props {
	locale: Locale;
	menu: NavItem[];
	text: HeaderText;
	spacetop: boolean;
	path?: string;
}

const storageKey = "theme";

/** Abre/cierra el menú móvil (misma lógica que setMenu del script de Header.astro). */
function setMenu(open: boolean) {
	const header = document.getElementById("header-nav");
	const menuButton = document.getElementById("menu-toggle");
	const panel = document.getElementById("mobile-menu");
	if (!menuButton || !panel) return;
	panel.hidden = !open;
	panel.style.display = open ? "flex" : "";
	// El menú ocupa toda la altura disponible bajo la cabecera.
	if (open && header) panel.style.height = `${window.innerHeight - header.getBoundingClientRect().bottom}px`;
	// Bloquea el scroll dejando el hueco de la barra (sin desplazamiento horizontal).
	if (open) document.documentElement.style.setProperty("--scrollbar-gap", `${window.innerWidth - document.documentElement.clientWidth}px`);
	document.documentElement.classList.toggle("menu-locked", open);
	menuButton.setAttribute("aria-expanded", String(open));
	menuButton.setAttribute("aria-label", (open ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen) ?? "");
	menuButton.querySelector(".icon-open")?.classList.toggle("hidden", open);
	menuButton.querySelector(".icon-close")?.classList.toggle("hidden", !open);
	header?.classList.toggle("menu-open", open);
}

export default function HeaderClient({ locale, menu, text, spacetop, path }: Props) {
	const browserPath = usePathname();
	const requestedPath = path ?? browserPath ?? "/";
	const esHref = localizedPath(requestedPath, "es");
	const enHref = localizedPath(requestedPath, "en");
	const homeHref = localizedPath("/", locale);
	const joinHref = localizedPath(ctaPaths.join, locale);

	// The English labels and the anniversary entry need additional room on one line.
	const extraWidth = Number(locale === "en") + Number(menu.some((item) => item.lxxv));
	// El menú de escritorio aparece siempre desde 1280 px. Con más entradas se aprieta el espaciado
	// y el botón "Hazte hermano" espera a pantallas más anchas (sigue en el menú de cada sección).
	const desktopWidth = 1280;
	const desktopNav = "xl:block";
	const desktopAction = ["xl:inline-flex", "min-[1440px]:inline-flex", "min-[1600px]:inline-flex"][extraWidth];
	const compactOnly = "xl:hidden";
	const tightNav = extraWidth > 0;

	const normalize = (p: string) => p.replace(/\/+$/, "") || "/";
	const current = normalize(requestedPath);
	const isExact = (href: string) => normalize(href) === current;
	const isSection = (href: string) => normalize(href) !== homeHref && normalize(href) !== "/" && current.startsWith(normalize(href) + "/");

	// Menú móvil cerrado al navegar (en Next el header puede persistir entre páginas).
	useEffect(() => {
		const panel = document.getElementById("mobile-menu");
		if (panel && !panel.hidden) setMenu(false);
	}, [browserPath]);

	useEffect(() => {
		const root = document.documentElement;
		const header = document.getElementById("header-nav");
		if (!header) return;
		const themeButtons = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-toggle]"));
		const pageListeners = new AbortController();
		const signal = pageListeners.signal;

		const updateHeader = () => {
			header.classList.toggle("is-scrolled", window.scrollY > 24);
			header.style.setProperty("--header-surface-opacity", String(Math.min(Math.max(window.scrollY, 0) / 64, 1)));
		};

		const applyTheme = (theme: string) => {
			const isDark = theme === "dark";
			root.classList.toggle("dark", isDark);
			try {
				localStorage.setItem(storageKey, theme);
			} catch {}
			themeButtons.forEach((button) => {
				button.setAttribute("aria-pressed", String(isDark));
				const label = (isDark ? button.dataset.themeLight : button.dataset.themeDark) ?? "";
				if (button.hasAttribute("data-theme-icon")) {
					button.setAttribute("aria-label", label);
					button.setAttribute("title", label);
					button.querySelector(".icon-moon")?.classList.toggle("hidden", isDark);
					button.querySelector(".icon-sun")?.classList.toggle("hidden", !isDark);
				} else {
					button.textContent = label;
				}
			});
			updateHeader();
		};

		let stored: string | null = null;
		try {
			stored = localStorage.getItem(storageKey);
		} catch {}
		applyTheme(stored || "dark");
		window.addEventListener("scroll", updateHeader, { passive: true, signal });
		// Al pulsar, el tema cambia de una vez; con View Transitions, como un fundido de toda la página.
		// Tema pendiente: con clics muy seguidos, el fundido aún no lo ha aplicado.
		let pendingTheme: string | null = null;
		const switchTheme = (theme: string) => {
			pendingTheme = theme;
			root.classList.add("theme-switching");
			const finish = () => {
				if (pendingTheme !== theme) return;
				pendingTheme = null;
				void getComputedStyle(root).color;
				root.classList.remove("theme-switching");
			};
			if (document.startViewTransition) {
				const transition = document.startViewTransition(() => applyTheme(theme));
				// Pulsar varias veces seguidas interrumpe el fundido anterior: no es un error.
				transition.ready.catch(() => {});
				transition.finished.catch(() => {}).finally(finish);
			} else {
				applyTheme(theme);
				finish();
			}
		};
		themeButtons.forEach((button) => {
			button.addEventListener("click", () => {
				const currentTheme = pendingTheme ?? (root.classList.contains("dark") ? "dark" : "light");
				switchTheme(currentTheme === "dark" ? "light" : "dark");
			}, { signal });
		});

		// Desplegables de escritorio: hover y botón (teclado). Sin JS, los enlaces de sección siguen funcionando.
		const items = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-item]"));
		const setOpen = (item: HTMLElement, open: boolean) => {
			item.classList.toggle("is-open", open);
			item.querySelector(".nav-toggle")?.setAttribute("aria-expanded", String(open));
		};
		const closeAll = (except?: HTMLElement) => {
			items.forEach((item) => {
				if (item !== except) setOpen(item, false);
			});
		};
		items.forEach((item) => {
			if (!item.querySelector(".dropdown")) return;
			item.addEventListener("mouseenter", () => {
				closeAll(item);
				setOpen(item, true);
			}, { signal });
			item.addEventListener("mouseleave", () => {
				if (!item.matches(":focus-within")) setOpen(item, false);
			}, { signal });
			item.querySelector(".nav-toggle")?.addEventListener("click", () => {
				const open = !item.classList.contains("is-open");
				closeAll(item);
				setOpen(item, open);
			}, { signal });
			item.addEventListener("focusout", (event) => {
				if (!item.contains(event.relatedTarget as Node | null)) setOpen(item, false);
			}, { signal });
		});
		document.addEventListener("click", (event) => {
			if (!(event.target as Element | null)?.closest?.("[data-nav-item]")) closeAll();
		}, { signal });

		// Menú móvil.
		const menuButton = document.getElementById("menu-toggle");
		const panel = document.getElementById("mobile-menu");
		menuButton?.addEventListener("click", () => setMenu(Boolean(panel?.hidden)), { signal });
		window.addEventListener("resize", () => {
			if (panel && !panel.hidden) panel.style.height = `${window.innerHeight - header.getBoundingClientRect().bottom}px`;
		}, { signal });
		panel?.querySelectorAll<HTMLElement>("[data-sub-toggle]").forEach((button) => {
			button.addEventListener("click", () => {
				const target = document.getElementById(button.getAttribute("aria-controls") ?? "");
				const open = button.getAttribute("aria-expanded") !== "true";
				button.setAttribute("aria-expanded", String(open));
				button.querySelector(".sub-chevron")?.classList.toggle("rotate-180", open);
				if (target) target.hidden = !open;
			}, { signal });
		});
		window.matchMedia(`(min-width: ${header.dataset.desktopWidth}px)`).addEventListener("change", (event) => {
			if (event.matches) setMenu(false);
		}, { signal });

		document.addEventListener("keydown", (event) => {
			if (event.key !== "Escape") return;
			const openItem = items.find((item) => item.classList.contains("is-open"));
			if (openItem) {
				const hadFocus = openItem.contains(document.activeElement);
				closeAll();
				if (hadFocus) openItem.querySelector<HTMLElement>(".nav-toggle")?.focus();
			}
			if (panel && !panel.hidden) {
				setMenu(false);
				menuButton?.focus();
			}
		}, { signal });

		return () => {
			pageListeners.abort();
			// El header se desmonta (p. ej. cambio a una página sin cabecera): no dejar el scroll bloqueado.
			if (panel && !panel.hidden) setMenu(false);
		};
	}, []);

	return (
		<>
			<header id="header-nav" data-desktop-width={desktopWidth} className="fixed top-0 z-50 h-fit w-full px-4 py-2 text-brand-pearl sm:px-6 sm:py-1">
				<div className="mx-auto max-w-[100rem]">
					<div className="flex min-h-12 items-center gap-2 sm:gap-3">
						<NextLink href={homeHref} aria-label={`${text.homeAria} · ${text.brandFull}`} className="flex shrink-0 items-center gap-[5px]">
							<span className="brand-mark" aria-hidden="true">
								{/* eslint-disable-next-line @next/next/no-img-element -- marca fija de 26px, igual que Header.astro. */}
								<img className="logo-dark" src={branding.navDark.src} alt="" width="26" height="26" />
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img className="logo-light hidden" src={branding.navLight.src} alt="" width="26" height="26" />
							</span>
							<span className="header-title relative flex flex-col pl-[8px] font-garamond font-semibold tracking-[0.025em] text-brand-pearl">
								<span>SEPULCRO</span>
								<span>DOLORES</span>
							</span>
						</NextLink>

						<nav aria-label={text.mainNav} className={cx("mr-4 hidden min-w-0 flex-1", desktopNav)}>
							<ul className="flex items-center justify-end gap-x-0.5 whitespace-nowrap">
								{menu.map((item, index) => (
									<li key={item.key} data-nav-item="" className={cx("nav-item relative", { hidden: item.href === homeHref })}>
										<div className={cx("nav-row flex items-center rounded-full", { "nav-lxxv": item.lxxv })}>
											<NextLink
												href={item.href}
												aria-current={isExact(item.href) ? "page" : undefined}
												data-active={isSection(item.href) || isExact(item.href) ? "" : undefined}
												className={cx("nav-link py-2 font-lato text-[0.68rem] font-bold uppercase", tightNav ? "tracking-[0.05em] min-[1440px]:tracking-[0.1em]" : "tracking-[0.1em]", " transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent", item.children.length ? "rounded-l-full pl-1 pr-1" : tightNav ? "rounded-full px-2 min-[1440px]:px-3" : "rounded-full px-3")}
											>
												{item.label}
											</NextLink>
											{item.children.length > 0 && (
												<button
													type="button"
													className="nav-toggle inline-flex h-8 w-5 items-center justify-center rounded-full text-brand-pearl/80 transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
													aria-expanded="false"
													aria-controls={`dd-${item.key}`}
													aria-label={`${text.showSubmenu} ${item.label}`}
												>
													<svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
												</button>
											)}
										</div>
										{item.children.length > 0 && (
											<div id={`dd-${item.key}`} className={cx("dropdown absolute top-full z-[60] w-max min-w-[15rem] max-w-[22rem] whitespace-normal pt-2", index >= 6 ? "right-0" : "left-0")}>
												<ul className="dropdown-inner border border-white/10 border-t-2 border-t-brand-red bg-[#1f1f1f] p-2 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
													{item.children.map((child) => (
														<li key={child.key}>
															<NextLink
																href={child.href}
																aria-current={isExact(child.href) ? "page" : undefined}
																className="block px-4 py-2.5 font-lato text-sm leading-5 text-brand-pearl/90 transition hover:bg-white/[0.06] hover:text-brand-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent aria-[current=page]:text-brand-accent"
															>
																{child.label}
															</NextLink>
														</li>
													))}
												</ul>
											</div>
										)}
									</li>
								))}
							</ul>
						</nav>
						<div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
							<NextLink href={joinHref} className={cx("cta-join hidden h-9 items-center rounded-full bg-brand-red px-4 font-lato text-xs font-bold uppercase tracking-[0.12em] text-brand-pearl transition hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent", desktopAction)}>
								{text.join}
							</NextLink>

							<nav aria-label={text.language} className="language-switch hidden h-9 items-center gap-0.5 rounded-full border border-brand-pearl/40 p-1 font-lato text-[0.68rem] font-bold uppercase tracking-[0.1em] text-brand-pearl sm:flex">
								<LangLink href={esHref} lang="es" active={locale === "es"} className="flex h-7 items-center rounded-full px-2.5 transition-colors" />
								<LangLink href={enHref} lang="en" active={locale === "en"} className="flex h-7 items-center rounded-full px-2.5 transition-colors" />
							</nav>

							<button
								type="button"
								data-theme-toggle=""
								data-theme-dark={text.themeDark}
								data-theme-light={text.themeLight}
								data-theme-icon=""
								aria-label={text.themeDark}
								title={text.themeDark}
								className="theme-toggle-desktop hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-pearl/40 text-brand-pearl transition-colors hover:border-brand-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:inline-flex"
								aria-pressed="false"
							>
								<svg className="icon-moon h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
								<svg className="icon-sun hidden h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
							</button>

							<button
								id="menu-toggle"
								type="button"
								aria-expanded="false"
								aria-controls="mobile-menu"
								aria-label={text.openMenu}
								data-label-open={text.openMenu}
								data-label-close={text.closeMenu}
								className={cx("menu-toggle inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-pearl/45 text-brand-pearl transition-colors hover:border-brand-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent", compactOnly)}
							>
								<svg className="icon-open h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
								<svg className="icon-close hidden h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
							</button>
						</div>
					</div>
				</div>

				<div id="mobile-menu" hidden className={cx("surface-dark absolute inset-x-0 top-full flex-col overflow-hidden border-t border-white/10 bg-brand-black text-brand-pearl shadow-2xl shadow-black/50", compactOnly)}>
					<nav aria-label={text.mainNav} className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 sm:px-6">
						<ul className="mobile-items min-h-0 flex-1 divide-y divide-brand-pearl/10 overflow-y-auto overscroll-contain py-2">
							{menu.map((item) => (
								<li key={item.key}>
									<div className="flex items-center">
										<NextLink
											href={item.href}
											aria-current={isExact(item.href) ? "page" : undefined}
											className={cx("flex-1 py-4 font-lato text-lg font-bold uppercase [@media(max-height:700px)]:py-2.5 [@media(max-height:700px)]:text-base tracking-[0.1em] aria-[current=page]:text-brand-accent", item.lxxv ? "text-brand-gold" : "text-brand-pearl")}
										>
											{item.label}
										</NextLink>
										{item.children.length > 0 && (
											<button
												type="button"
												data-sub-toggle=""
												aria-expanded="false"
												aria-controls={`m-${item.key}`}
												aria-label={`${text.showSubmenu} ${item.label}`}
												className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-pearl/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
											>
												<svg className="sub-chevron h-4 w-4 transition-transform" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
											</button>
										)}
									</div>
									{item.children.length > 0 && (
										<ul id={`m-${item.key}`} hidden className="mb-3 ml-3 space-y-0.5 border-l border-brand-accent pl-3">
											{item.children.map((child) => (
												<li key={child.key}>
													<NextLink href={child.href} aria-current={isExact(child.href) ? "page" : undefined} className="block py-2.5 font-lato text-base leading-6 text-brand-pearl/80 aria-[current=page]:text-brand-accent">
														{child.label}
													</NextLink>
												</li>
											))}
										</ul>
									)}
								</li>
							))}
						</ul>

						<div className="flex shrink-0 flex-col gap-3 border-t border-brand-pearl/10 py-4">
							<NextLink href={joinHref} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-red px-5 font-lato text-sm font-bold uppercase tracking-[0.12em] text-brand-pearl">
								{text.join}
							</NextLink>
							<div className="flex items-center gap-3 sm:hidden">
								<nav aria-label={text.language} className="flex h-11 flex-1 items-center gap-1 rounded-full border border-brand-pearl/30 p-1 font-lato text-sm font-bold uppercase tracking-[0.12em]">
									<LangLink href={esHref} lang="es" active={locale === "es"} className="flex h-full flex-1 items-center justify-center rounded-full" />
									<LangLink href={enHref} lang="en" active={locale === "en"} className="flex h-full flex-1 items-center justify-center rounded-full" />
								</nav>
								<button
									type="button"
									data-theme-toggle=""
									data-theme-dark={text.themeDark}
									data-theme-light={text.themeLight}
									className="h-11 flex-1 rounded-full border border-brand-pearl/45 px-4 font-lato text-sm font-bold uppercase tracking-[0.12em] text-brand-pearl"
									aria-pressed="false"
								>
									{text.themeDark}
								</button>
							</div>
						</div>
					</nav>
				</div>
			</header>
			{spacetop ? <div className="mt-[100px]" /> : null}
		</>
	);
}

/**
 * Enlace del selector de idioma. Es -> en es una carga completa de documento (dos root layouts):
 * <a> normal en lugar de <Link> para no intentar una navegación cliente entre root layouts.
 */
function LangLink({ href, lang, active, className }: { href: string; lang: "es" | "en"; active: boolean; className: string }) {
	return (
		<a href={href} lang={lang} hrefLang={lang} className={cx(className, { "bg-brand-pearl text-brand-black": active })} aria-current={active ? "true" : undefined}>
			{lang === "es" ? "ES" : "EN"}
		</a>
	);
}
