import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import FactList from "@/components/page/FactList";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.hazteHermano;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/hazte-hermano", locale });
}

export default function HazteHermano({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.hazteHermano;
	return (
		<ContentPage heroImage="portadores"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/hazte-hermano"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<section aria-labelledby="quien" className="max-w-3xl">
				<h2 id="quien" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.who.title}</h2>
				<div className="mt-5 space-y-5 font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80 sm:text-lg">
					{t.who.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
					<p>
						<Link className="text-brand-accent underline underline-offset-4 dark:text-brand-accent" href={localizeHref("/cofradia/fines", locale)}>{t.who.finesLink}</Link>
					</p>
				</div>
				<FactList className="mt-6" locale={locale} items={[{ term: t.who.requirements }, { term: t.who.fee }]} />
			</section>

			<ProseSection id="solicitud" title={t.apply.title} paragraphs={t.apply.paragraphs}>
				<p>
					<a
						href="/formulario"
						target="_blank"
						rel="noopener"
						className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 font-lato text-sm font-bold uppercase tracking-[0.12em] !text-brand-pearl !no-underline transition hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
					>
						{t.apply.button}
					</a>
				</p>
				<p><Link href={localizeHref("/contacto", locale)}>{t.apply.contactLink}</Link></p>
			</ProseSection>

			<ProseSection id="datos" title={t.data.title} paragraphs={[t.data.text]}>
				<p><Link href={localizeHref("/privacidad", locale)}>{t.data.link}</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
