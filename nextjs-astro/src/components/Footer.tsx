import type { ComponentType } from "react";
import NextLink from "next/link";
import { branding } from "@/data/siteImages";
import IconFacebook from "./icons/IconFacebook";
import IconInstagram from "./icons/IconInstagram";
import IconMap from "./icons/IconMap";
import IconEmail from "./icons/IconEmail";
import { ctaPaths, legalPaths } from "@/data/navigation";
import { filterLxxv } from "@/lib/lxxv";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

interface Props {
	locale: Locale;
}

export default function Footer({ locale }: Props) {
	const translations = getTranslations(locale);
	// Lecturas literales: Next sustituye solo accesos `process.env.PUBLIC_X` (ver MIGRATION.md).
	const PUBLIC_FACEBOOK_URL = process.env.PUBLIC_FACEBOOK_URL;
	const PUBLIC_INSTAGRAM_URL = process.env.PUBLIC_INSTAGRAM_URL;
	const PUBLIC_FACEBOOK_JOVEN_URL = process.env.PUBLIC_FACEBOOK_JOVEN_URL;
	const PUBLIC_INSTAGRAM_JOVEN_URL = process.env.PUBLIC_INSTAGRAM_JOVEN_URL;

	const currentYear = new Date().getFullYear();
	const email = "secretaria@sepulcroydoloresmotril.es";
	// Redes de la cofradía y del Grupo Joven. Sin URL en el entorno, enlazan a /links.
	const socialGroups = [
		{ label: translations.footer.socialNetworks, caption: translations.nav.labels.cofradia, facebook: PUBLIC_FACEBOOK_URL, instagram: PUBLIC_INSTAGRAM_URL },
		{ label: translations.footer.youthNetworks, caption: translations.nav.labels.grupoJoven, facebook: PUBLIC_FACEBOOK_JOVEN_URL, instagram: PUBLIC_INSTAGRAM_JOVEN_URL },
	].map((group) => ({
		...group,
		links: [
			{ name: "Facebook", url: group.facebook, Icon: IconFacebook as ComponentType<{ size?: string; title?: string }> },
			{ name: "Instagram", url: group.instagram, Icon: IconInstagram as ComponentType<{ size?: string; title?: string }> },
		],
	}));
	const homeHref = localizedPath("/", locale);
	const quickLinks = [
		{ label: translations.nav.cta.join, href: localizedPath(ctaPaths.join, locale) },
		{ label: translations.nav.cta.collaborate, href: localizedPath(ctaPaths.collaborate, locale) },
		{ label: translations.nav.cta.agenda, href: localizedPath(ctaPaths.agenda, locale) },
		{ label: translations.nav.cta.contact, href: localizedPath(ctaPaths.contact, locale) },
	];
	// Añade `url` cuando se confirme la dirección oficial de cada entidad; sin url se muestra solo el texto.
	// Las Escuelas del Ave María se vinculan a las becas del LXXV: solo con la variable activa.
	const interestLinks: { label: string; url?: string; lxxv?: boolean }[] = [
		{ label: translations.footer.interest.parroquia },
		{ label: translations.footer.interest.arzobispado },
		{ label: translations.footer.interest.agrupacion },
		{ label: translations.footer.interest.jesusAbandonado, lxxv: true },
		{ label: translations.footer.interest.avemaria, lxxv: true },
	];
	const legalLinks = legalPaths.map((item) => ({ label: translations.nav.labels[item.key], href: localizedPath(item.href, locale) }));
	const linkClass = "transition hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";
	const caption = "font-garamond text-xl leading-tight text-brand-pearl";
	const listClass = "mt-5 space-y-3 font-lato text-sm text-brand-pearl/75";

	return (
		<footer className="surface-dark border-t border-white/10 bg-brand-black text-brand-pearl">
			<div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-14 lg:px-8 lg:pt-20">
				<div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_max-content_1fr_0.8fr] lg:gap-10">
					<div className="flex flex-col items-center gap-6 text-center sm:col-span-2 lg:col-span-1">
						<NextLink href={homeHref} aria-label={translations.brand.full} className="block w-28 shrink-0 transition-opacity hover:opacity-80 sm:w-32">
							<picture>
								<source srcSet={branding.contorno.src} type="image/webp" />
								{/* eslint-disable-next-line @next/next/no-img-element -- réplica exacta de <picture><img> de Footer.astro. */}
								<img src={branding.contorno.src} alt={translations.footer.shieldAlt} className="aspect-square w-full object-contain" />
							</picture>
						</NextLink>

						<div className="flex items-start justify-center divide-x divide-white/10">
							{socialGroups.map((group) => (
								<nav key={group.caption} aria-label={group.label} className="flex flex-col items-center gap-3 px-6">
									<p className="font-lato text-[0.65rem] font-bold uppercase tracking-[0.16em] text-brand-pearl/55">{group.caption}</p>
									<div className="flex gap-2.5">
										{group.links.map(({ name, url, Icon }) => {
											const cls = "inline-flex h-11 w-11 items-center justify-center text-brand-pearl/85 transition hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";
											return url ? (
												<a key={name} href={url} target="_blank" rel="noopener" aria-label={`${name} · ${group.caption}`} className={cls}>
													<Icon size="18" title={name} />
												</a>
											) : (
												<NextLink key={name} href={localizedPath("/links", locale)} aria-label={`${name} · ${group.caption}`} className={cls}>
													<Icon size="18" title={name} />
												</NextLink>
											);
										})}
									</div>
								</nav>
							))}
						</div>
					</div>

					<div>
						<p className={caption}>{translations.footer.contact}</p>
						<dl className="mt-5 space-y-5 font-lato">
							<div>
								<dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-pearl/60"><IconMap size="15" /> {translations.footer.domicile}</dt>
								<dd className="mt-1.5 text-sm leading-6 text-brand-pearl/80"><address className="not-italic">Calle Comedias, 14, Motril, Granada, España</address></dd>
							</div>
							<div>
								<dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-pearl/60"><IconEmail size="15" /> {translations.footer.officialEmail}</dt>
								<dd className="mt-1.5 text-sm text-brand-pearl/80"><a className={`${linkClass} break-all`} href={`mailto:${email}`}>{email}</a></dd>
							</div>
						</dl>
					</div>

					<nav aria-label={translations.footer.quickAccess}>
						<p className={caption}>{translations.footer.quickAccess}</p>
						<ul className={`${listClass} flex flex-col !space-y-0 gap-3`}>
							{[...quickLinks.slice(1), quickLinks[0]].map((link) => link === quickLinks[0] ? (
								<li key={link.href} className="pt-2">
									<NextLink className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-brand-red px-5 font-lato text-xs font-bold uppercase tracking-[0.12em] text-brand-pearl transition hover:bg-[#7d1518] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black" href={link.href}>{link.label}</NextLink>
								</li>
							) : (
								<li key={link.href}><NextLink className={linkClass} href={link.href}>{link.label}</NextLink></li>
							))}
						</ul>
					</nav>
					<nav aria-label={translations.footer.interestLinks}>
						<p className={caption}>{translations.footer.interestLinks}</p>
						<ul className={listClass}>
							{filterLxxv(interestLinks).map((link) => (
								<li key={link.label}>{link.url ? <a className={linkClass} href={link.url} target="_blank" rel="noopener">{link.label}</a> : <span>{link.label}</span>}</li>
							))}
						</ul>
					</nav>
					<nav aria-label={translations.footer.legalNav}>
						<p className={caption}>{translations.footer.legal}</p>
						<ul className={listClass}>
							{legalLinks.map((link) => <li key={link.href}><NextLink className={linkClass} href={link.href}>{link.label}</NextLink></li>)}
						</ul>
					</nav>
				</div>

				<div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 font-lato text-[0.65rem] uppercase tracking-[0.14em] text-brand-pearl/60 sm:flex-row sm:items-center sm:justify-between">
					<span>© {currentYear} {translations.brand.full}</span>
					<span>Motril · Granada</span>
				</div>
			</div>
		</footer>
	);
}
