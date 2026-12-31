import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import Callout from "@/components/page/Callout";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export default function SalidaExtraordinaria({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.salida;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/salida-extraordinaria"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="primeraSalidaDolorosa1952"
			image="primeraSalidaDolorosa1952"
		>
			<Callout variant="note">{translations.lxxv.common.programNote}</Callout>

			<ProseSection title={t.sense.title} paragraphs={t.sense.paragraphs} />

			<section aria-labelledby="datos" className="max-w-3xl">
				<h2 id="datos" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.factsTitle}</h2>
				<FactList
					className="mt-6"
					locale={locale}
					items={[
						{ term: t.facts.date, value: t.facts.dateValue },
						{ term: t.facts.itinerary },
						{ term: t.facts.schedule },
						{ term: t.facts.poster },
					]}
				/>
				<p className="mt-4 font-lato text-sm text-brand-black/70 dark:text-brand-pearl/70">{t.facts.posterNote}</p>
			</section>

			<Figure image="dolorosaIllanesPrimeraSalida1952" locale={locale} />

			<ProseSection title={t.charity.title} paragraphs={t.charity.paragraphs}>
				<p>
					{t.charity.becasText}{" "}
					<Link href={localizedPath("/obra-social/becas-ave-maria", locale)}>{t.charity.becasLink}</Link>
				</p>
			</ProseSection>
		</ContentPage>
	);
}
