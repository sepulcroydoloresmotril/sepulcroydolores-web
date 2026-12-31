import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import { homePhotos } from "@/data/siteImages";
import { images, type ImageKey } from "@/data/images";
import { isImageVisible } from "@/lib/images";
import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import HomeMissionReveal from "./HomeMissionReveal";
import s from "./home.module.css";

// Una foto por tarjeta de "Nuestra misión", en el mismo orden que translations.home.mission.cards.
const missionPhotos: ImageKey[] = [
	"pasoSepulcro1959", // Culto y vida sacramental
	"cultosMensuales", // Actos propios de evangelización
	"claustral2026Jovenes", // Formación cristiana
	"urnaPlata", // Patrimonio religioso y cultural
	"capilla2005", // Acción social y servicio
	"horaSantaVelas", // Juventud y voluntariado
	"alzada2010", // Actividades en Motril
];

export default function Home({ locale }: { locale: Locale }) {
	const PUBLIC_GOOGLE_FORM_URL = process.env.PUBLIC_GOOGLE_FORM_URL;
	const translations = getTranslations(locale);
	const basePath = locale === "en" ? "/en" : "";
	const registrationUrl = PUBLIC_GOOGLE_FORM_URL || `${basePath}/formulario`;

	// Accesos de "Seguimos construyendo comunidad", con la foto que rellena la línea al pasar el ratón.
	const todayLinks = [
		{ label: translations.home.today.membership, href: registrationUrl, image: "viernesSanto2010" as ImageKey },
		{ label: translations.home.today.links, href: `${basePath}/links`, image: "corpusEntrada" as ImageKey },
		{ label: translations.home.today.conferences, href: `${basePath}/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024`, image: "yacenteEstudio1" as ImageKey },
	].map((link) => ({ ...link, external: link.href.startsWith("http"), photo: isImageVisible(link.image) ? images[link.image] : undefined }));

	return (
		<PageShell locale={locale} header footer>
			<main className={s.home}>
				<section id="inicio" className={cx("home-cover", s.homeCover, "surface-dark bg-brand-black text-brand-pearl")}>
					<div className={cx("cover-main", s.coverMain)}>
						<div className={cx("cover-copy", s.coverCopy)}>
							<h1 className={cx("cover-title", s.coverTitle, "font-garamond !normal-case")}>
								{translations.brand.full}
							</h1>
							<span aria-hidden="true" className={cx("cover-rule", s.coverRule, "mt-8 block h-px w-16 bg-brand-accent")}></span>
							<p className={cx("cover-lead", s.coverLead, "mt-8 max-w-[40ch] text-lg leading-relaxed text-brand-pearl/80 sm:text-xl")}>{translations.home.hero.description}</p>
							<div className={cx("cover-actions", s.coverActions, "mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap")}>
								<a href="#historia"
									className={cx("btn-primary", s.btnPrimary, "inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-red px-7 text-sm font-bold uppercase tracking-[0.12em] text-brand-pearl")}>
									{translations.home.hero.historyCta}
									<svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v12M3.5 9.5 8 14l4.5-4.5" /></svg>
								</a>
								<a href={registrationUrl} target={registrationUrl.startsWith("http") ? "_blank" : undefined}
									rel={registrationUrl.startsWith("http") ? "noopener" : undefined}
									className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-pearl/35 px-7 text-sm font-bold uppercase tracking-[0.12em] text-brand-pearl transition-colors duration-300 hover:border-brand-pearl hover:bg-brand-pearl hover:text-brand-black">
									{translations.home.hero.membershipCta}
								</a>
							</div>
						</div>
						<div className={cx("cover-media", s.coverMedia)}>
							<Image src={homePhotos.procesion} quality={82} alt={translations.home.hero.imageAlt} priority width={1500} height={1000} className={cx("cover-photo", s.coverPhoto)} />
						</div>
					</div>
				</section>

				<section id="historia" className="bg-surface px-6 py-24 text-brand-black dark:text-brand-pearl sm:px-10 sm:py-32 lg:px-12">
					<div className="mx-auto grid max-w-site gap-16 xl:grid-cols-[0.8fr_1.2fr]">
						<div className="xl:sticky xl:top-32 xl:self-start">
							<h2 className={cx("section-title", s.sectionTitle, "max-w-xl font-garamond !normal-case")}>{translations.home.history.title}</h2>
							<p className="mt-7 max-w-xl font-lato text-base leading-8 text-brand-black/75 dark:text-brand-pearl/75 sm:text-lg">
								{translations.home.history.description}
							</p>
						</div>

						<ol className={cx("history-list", s.historyList)}>
							{translations.home.history.milestones.map((milestone, index) => (
								<li key={index} className={cx("history-item", s.historyItem, "relative")} style={{ "--i": index } as CSSProperties}>
									<span aria-hidden="true" className={cx("timeline-marker", s.timelineMarker, "absolute top-1.5 h-2.5 w-2.5 rotate-45 bg-brand-accent ring-[6px] ring-[rgb(var(--surface))]")}></span>
									<p className="tabular font-garamond text-lg font-semibold leading-none text-brand-accent">{milestone.period}</p>
									<h3 className="mt-3 font-garamond !normal-case text-[1.75rem] font-semibold leading-tight">{milestone.title}</h3>
									<p className={cx("history-text", s.historyText, "mt-3 max-w-[48ch] font-lato text-base leading-7 text-brand-black/70 dark:text-brand-pearl/70")}>{milestone.description}</p>
								</li>
							))}
						</ol>
					</div>
				</section>

				<section id="patrimonio" className="bg-brand-pearl px-6 py-24 text-brand-black dark:bg-brand-black dark:text-brand-pearl sm:px-10 sm:py-32 lg:px-12">
					<div className="mx-auto grid max-w-site items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
						<div className="order-2 lg:order-1">
							<h2 className={cx("section-title", s.sectionTitle, "font-garamond !normal-case")}>{translations.home.heritage.title}</h2>
							<p className="mt-7 max-w-[56ch] font-lato text-base leading-8 text-brand-black/75 dark:text-brand-pearl/75 sm:text-lg">
								{translations.home.heritage.description}
							</p>

							<div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8">
								{translations.home.heritage.works.map((work, index) => (
									<article key={index} className="border-t border-brand-accent pt-5">
										<h3 className="font-garamond !normal-case text-[1.65rem] font-semibold leading-tight">{work.title}</h3>
										<p className="tabular mt-2 font-lato text-xs font-bold uppercase tracking-[0.14em] text-brand-accent">{work.period}</p>
										<p className="mt-3 font-lato text-sm leading-7 text-brand-black/70 dark:text-brand-pearl/70">{work.description}</p>
									</article>
								))}
							</div>
						</div>

						<figure className="heritage-figure order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
							<div className="overflow-hidden rounded-[3px] bg-brand-black">
								<Image
									src={homePhotos.historica} quality={82}
									alt={translations.home.heritage.imageAlt}
									loading="lazy"
									width={2048} height={1135}
									className="aspect-[4/5] w-full object-cover object-left grayscale transition duration-[1400ms] ease-out-expo hover:grayscale-0"
								/>
							</div>
							<figcaption className="mt-4 flex items-center gap-3 font-lato text-xs uppercase tracking-[0.16em] text-muted">
								<span aria-hidden="true" className="h-px w-8 bg-brand-accent"></span>{translations.home.heritage.imageCaption}
							</figcaption>
						</figure>
					</div>
				</section>

				<section id="identidad-sacramental" className="identity bg-brand-red px-6 py-24 text-brand-pearl sm:px-10 sm:py-32 lg:px-12">
					<div className="mx-auto max-w-site">
						<div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-24">
							<h2 className={cx("section-title", s.sectionTitle, "font-garamond !normal-case")}>{translations.home.identity.title}</h2>
							<p className="font-lato text-base leading-8 text-[#f6e3e1] sm:text-lg">{translations.home.identity.description}</p>
						</div>

						<div className="mt-16 grid border-t border-[#f4f2ef]/30 md:grid-cols-3">
							{translations.home.identity.cards.map((card, index) => (
								<article key={index} className={cx("identity-item", s.identityItem, "py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0")}>
									<h3 className="font-garamond !normal-case text-[2rem] font-medium leading-tight">{card.title}</h3>
									<p className="mt-4 font-lato text-sm leading-7 text-[#f6e3e1]">{card.description}</p>
								</article>
							))}
						</div>
					</div>
				</section>

				<section id="mision" aria-labelledby="mission-heading" className="border-y border-line">
					<div className="mx-auto max-w-site-x px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
						<div className={cx("mission-intro", s.missionIntro)}>
							<h2 id="mission-heading" className={cx("section-title", s.sectionTitle, "font-garamond !normal-case")}>{translations.home.mission.title}</h2>
							<p className="text-base leading-7 text-brand-black/80 dark:text-brand-pearl/85">{translations.home.mission.description}</p>
						</div>
						<div className={cx("mission-grid", s.missionGrid)} data-mission-grid>
							{translations.home.mission.cards.map((card, index) => {
								const key = missionPhotos[index];
								const photo = key && isImageVisible(key) ? images[key] : undefined;
								return (
									<article key={index} className={cx("mission-card", s.missionCard, { "has-photo": !!photo })} style={{ "--i": index } as CSSProperties}>
										{photo && (
											<div className={cx("mission-media", s.missionMedia)} aria-hidden="true">
												<Image src={photo.src} alt="" sizes="(min-width: 1024px) 40vw, (min-width: 700px) 50vw, 100vw" loading="lazy" className={cx("mission-photo", s.missionPhoto)} />
											</div>
										)}
										<div className={cx("mission-body", s.missionBody)}>
											<span aria-hidden="true" className={cx("mission-rule", s.missionRule)}></span>
											<h3 className="font-garamond !normal-case">{card.title}</h3>
											<p>{card.description}</p>
										</div>
									</article>
								);
							})}
						</div>
					</div>
				</section>

				<section id="actualidad" className={cx("today", s.today, "border-t border-line bg-surface-2 px-6 py-24 text-brand-black dark:text-brand-pearl sm:px-10 sm:py-32 lg:px-12")}>
					<div className="mx-auto max-w-site">
						<div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24">
							<h2 className={cx("section-title", s.sectionTitle, "font-garamond !normal-case")}>{translations.home.today.title}</h2>
							<p className="max-w-xl font-lato text-base leading-8 text-brand-black/75 dark:text-brand-pearl/75 sm:text-lg">
								{translations.home.today.description}
							</p>
						</div>

						<nav aria-label={translations.home.today.officialAccess} className={cx("today-list", s.todayList, "mt-16 sm:mt-20")}>
							{todayLinks.map((link) => {
								const rowClass = cx("today-row", s.todayRow, "group !no-underline");
								const inner = (
									<>
										{link.photo && (
											<span className={cx("today-fill", s.todayFill)} aria-hidden="true">
												<Image src={link.photo.src} alt="" sizes="100vw" loading="lazy" className={cx("today-photo", s.todayPhoto)} />
											</span>
										)}
										<span className={cx("today-label", s.todayLabel, "font-garamond")}>{link.label}</span>
										<svg className={cx("today-arrow", s.todayArrow)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
											{link.external ? <path d="M9 23 23 9M11 9h12v12" /> : <path d="M4 16h24M19 7l9 9-9 9" />}
										</svg>
									</>
								);
								// /formulario es una redirección a un formulario externo: enlace normal, no navegación cliente.
								return link.href === registrationUrl ? (
									<a key={link.href} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener" : undefined} className={rowClass}>{inner}</a>
								) : (
									<Link key={link.href} href={link.href} className={rowClass}>{inner}</Link>
								);
							})}
						</nav>
					</div>
				</section>
			</main>
			<HomeMissionReveal />
		</PageShell>
	);
}
