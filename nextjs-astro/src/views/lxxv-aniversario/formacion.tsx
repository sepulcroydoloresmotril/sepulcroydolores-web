import ContentPage from "@/components/page/ContentPage";
import Pending from "@/components/page/Pending";
import Callout from "@/components/page/Callout";
import Figure from "@/components/page/Figure";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function Formacion({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.formacion;
	const h = "font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight";
	const label = "font-lato text-xs font-bold uppercase tracking-[0.18em] text-brand-gold";
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/formacion"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="dolorosaIllanesPrimeraSalida1952"
			image="dolorosaIllanesPrimeraSalida1952"
		>
			<Callout variant="note">{translations.lxxv.common.programNote} {t.note}</Callout>
			<ol className="list-none space-y-6 p-0">
				{
					t.talks.map((talk, i) => (
						<li key={i} className="max-w-3xl rounded-md border border-line bg-surface p-6">
							<p className={label}>{i + 1} / {t.talks.length} · {talk.reading}</p>
							<h2 className={h + " mt-2"}>{talk.title}</h2>
							<p className="mt-3 font-lato leading-7 text-brand-black/80 dark:text-brand-pearl/80">{talk.text}</p>
							<dl className="mt-4 space-y-2 font-lato text-sm leading-6 text-brand-black/75 dark:text-brand-pearl/75">
								<div>
									<dt className="inline font-bold">{t.labels.speaker}: </dt>
									<dd className="inline">{talk.speaker}</dd>
								</div>
								<div>
									<dt className="inline font-bold">{t.labels.media}: </dt>
									<dd className="inline">{talk.media}</dd>
								</div>
								<div>
									<dt className="inline font-bold">{t.labels.date}: </dt>
									<dd className="inline"><Pending locale={locale} inline /></dd>
								</div>
							</dl>
						</li>
					))
				}
			</ol>
			<Pending locale={locale} missing={t.pendingMissing} />
			<Figure image="capillaDoloresLienzoMater" locale={locale} />
		</ContentPage>
	);
}
