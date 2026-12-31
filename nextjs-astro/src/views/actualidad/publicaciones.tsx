import type { Metadata } from "next";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { publicaciones } from "@/data/publicaciones";
import { getTranslations, type Locale } from "@/lib/i18n";

export function publicacionesMetadata(locale: Locale): Metadata {
	const translations = getTranslations(locale);
	const p = translations.actualidad.publicaciones;
	return contentPageMetadata({
		title: translations.nav.labels.publicaciones,
		metaTitle: p.meta.title,
		description: p.meta.description,
		keywords: p.meta.keywords,
		path: "/actualidad/publicaciones",
		locale,
	});
}

export default function Publicaciones({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const p = translations.actualidad.publicaciones;
	const intl = locale === "en" ? "en-GB" : "es-ES";
	const formatDate = (value: string) => (/^\d{4}$/.test(value) ? value : new Date(value).toLocaleDateString(intl, { dateStyle: "long", timeZone: "UTC" }));

	return (
		<ContentPage
			heroImage="revistaAlmeria1912"
			title={translations.nav.labels.publicaciones}
			metaTitle={p.meta.title}
			description={p.meta.description}
			keywords={p.meta.keywords}
			path="/actualidad/publicaciones"
			locale={locale}
			eyebrow={p.eyebrow}
			lead={p.lead}
		>
			<ProseSection id="revista" title={p.revistaTitle} paragraphs={[p.revistaText]} />

			<ProseSection id="publicaciones" title={p.listTitle}>
				<ul className="list-none space-y-4 p-0">
					{publicaciones.map((item) => (
						<li key={item.id} className="rounded-md border border-line bg-surface p-5">
							<p className="font-lato text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-accent">
								{p.kinds[item.kind]} · {formatDate(item.date)}
							</p>
							<h3 className="mt-1 font-garamond !text-2xl !normal-case !leading-tight font-semibold text-brand-black dark:text-brand-pearl">{item.title[locale]}</h3>
							{item.description && <p className="mt-2 text-base leading-7">{item.description[locale]}</p>}
							{item.href && (
								<p className="mt-3"><a href={item.href} target="_blank" rel="noopener">{p.download} →</a></p>
							)}
						</li>
					))}
				</ul>
			</ProseSection>
		</ContentPage>
	);
}
