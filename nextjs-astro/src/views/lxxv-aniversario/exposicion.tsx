import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Callout from "@/components/page/Callout";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function Exposicion({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.exposicion;
	const h = "font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight";
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/exposicion"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="capillaDoloresLienzoMater"
			image="capillaDoloresLienzoMater"
		>
			<Callout variant="note">{translations.lxxv.common.programNote}</Callout>
			<ProseSection paragraphs={t.intro} />

			<section aria-labelledby="ambitos">
				<h2 id="ambitos" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.ambitosTitle}</h2>
				<ol className="mt-6 grid list-none gap-5 p-0 sm:grid-cols-2">
					{
						t.ambitos.map((ambito, i) => (
							<li key={i} className="rounded-md border border-line bg-surface p-6">
								<p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{i + 1}</p>
								<h3 className={h + " mt-1"}>{ambito.title}</h3>
								<p className="mt-3 font-lato text-sm leading-7 text-brand-black/75 dark:text-brand-pearl/75">{ambito.text}</p>
							</li>
						))
					}
				</ol>
			</section>

			<section aria-labelledby="datos" className="max-w-3xl">
				<h2 id="datos" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.factsTitle}</h2>
				<FactList
					className="mt-6"
					locale={locale}
					items={[
						{ term: t.facts.date, value: t.facts.dateValue },
						{ term: t.facts.place },
						{ term: t.facts.organizer, value: t.facts.organizerValue },
					]}
				/>
			</section>

			<ImageGallery images={["retratoBelluga1762", "altarBendicionDolorosa1952"]} locale={locale} />
		</ContentPage>
	);
}
