import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import IconFacebook from "@/components/icons/IconFacebook";
import IconInstagram from "@/components/icons/IconInstagram";
import IconEmail from "@/components/icons/IconEmail";
import { branding } from "@/data/siteImages";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function LinksPage({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const basePath = locale === "en" ? "/en" : "";

	const PUBLIC_FACEBOOK_URL = process.env.PUBLIC_FACEBOOK_URL;
	const PUBLIC_INSTAGRAM_URL = process.env.PUBLIC_INSTAGRAM_URL;
	const PUBLIC_GOOGLE_FORM_URL = process.env.PUBLIC_GOOGLE_FORM_URL;

	const email = "secretaria@sepulcroydoloresmotril.es";

	const links = [
		{
			...translations.links.items[0],
			href: PUBLIC_GOOGLE_FORM_URL || `${basePath}/formulario`,
			img: branding.light.src,
			external: true,
		},
		{
			...translations.links.items[1],
			href: `${basePath}/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024`,
			img: "/img/social/og-image-conferencias.jpg",
			external: false,
		},
	];

	const rrss = [
		{ title: "Facebook", href: PUBLIC_FACEBOOK_URL, icon: IconFacebook, external: true },
		{ title: "Instagram", href: PUBLIC_INSTAGRAM_URL, icon: IconInstagram, external: true },
		{ title: "Email", href: `mailto:${email}`, icon: IconEmail, external: true },
	];

	return (
		<ContentPage title={translations.links.title} metaTitle={translations.links.meta.title}
			description={translations.links.meta.description} keywords={translations.links.meta.keywords}
			path="/links" locale={locale} eyebrow={translations.links.eyebrow} sectionNav={[]}>
			<ul className="divide-y divide-line border-y border-line">
				{links.map(link => {
					const className = "group flex items-center gap-4 py-6 sm:gap-8";
					const inner = (
						<>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={link.img} alt="" className="h-16 w-16 shrink-0 bg-brand-pearl object-cover sm:h-24 sm:w-24" />
							<div className="min-w-0 flex-1">
								<h2 className="font-garamond !text-2xl !normal-case group-hover:underline decoration-1 underline-offset-4 sm:!text-3xl">{link.title}</h2>
								<p className="mt-2 max-w-[65ch] text-sm leading-6 text-brand-black/80 dark:text-brand-pearl/80">{link.description}</p>
							</div>
							<span aria-hidden="true" className="text-xl text-brand-accent">{link.external ? "↗" : "→"}</span>
						</>
					);
					return (
						<li key={link.href}>
							{link.external ? (
								<a href={link.href} target="_blank" rel="noopener" className={className}>{inner}</a>
							) : (
								<Link href={link.href} className={className}>{inner}</Link>
							)}
						</li>
					);
				})}
			</ul>
			<ul className="flex flex-wrap gap-x-8 gap-y-2">
				{rrss.filter(link => link.href).map(({ icon: Icon, ...link }) => (
					<li key={link.title}><a className="inline-flex min-h-11 items-center gap-3 underline underline-offset-4" href={link.href} target={link.href!.startsWith("mailto:") ? undefined : "_blank"} rel="noopener">
						<Icon size="20" />{link.title}
					</a></li>
				))}
			</ul>
		</ContentPage>
	);
}
