import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import Callout from "@/components/page/Callout";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export default function LxxvIndex({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).lxxv.index;
	const hrefs = [
		"/lxxv-aniversario/programa",
		"/lxxv-aniversario/cultos",
		"/lxxv-aniversario/salida-extraordinaria",
		"/lxxv-aniversario/formacion",
		"/lxxv-aniversario/conferencias",
		"/lxxv-aniversario/exposicion",
		"/lxxv-aniversario/publicaciones",
	];
	const images = ["altarBendicionDolorosa1952", "altarBendicionDolorosa1952", "primeraSalidaDolorosa1952", "dolorosaIllanesPrimeraSalida1952", "retratoBelluga1762", "capillaDoloresLienzoMater", "illanesTrabajando1930"] as const;
	const cards = t.cards.items.map((item, i) => ({ ...item, href: hrefs[i], image: images[i], lxxv: true }));

	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="dolorosaIllanesPrimeraSalida1952"
			image="dolorosaIllanesPrimeraSalida1952"
		>
			<div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
				<ProseSection title={t.sense.title} paragraphs={t.sense.paragraphs} />
				<Figure image="logoLxxv" locale={locale} caption={false} class="mx-auto max-w-xs" />
			</div>

			<Figure image="altarBendicionDolorosa1952" locale={locale} />

			<section aria-labelledby="pilares">
				<h2 id="pilares" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.pillars.title}</h2>
				<p className="mt-4 max-w-3xl font-lato leading-7 text-brand-black/80 dark:text-brand-pearl/80">{t.pillars.intro}</p>
				<ol className="mt-6 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
					{
						t.pillars.items.map((pillar, i) => (
							<li key={i} className="rounded-md border border-line bg-surface p-6">
								<p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{["I","II","III","IV","V","VI","VII"][i]}</p>
								<h3 className="mt-1 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight">{pillar.title}</h3>
								<p className="mt-3 font-lato text-sm leading-7 text-brand-black/75 dark:text-brand-pearl/75">{pillar.text}</p>
								{i === 1 && (
									<p className="mt-3 font-lato text-sm">
										<Link href={localizedPath("/obra-social/becas-ave-maria", locale)}>{t.pillars.becasText}</Link>
									</p>
								)}
							</li>
						))
					}
				</ol>
			</section>

			<section aria-labelledby="fechas" className="max-w-3xl">
				<h2 id="fechas" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.dates.title}</h2>
				<FactList className="mt-6" locale={locale} items={t.dates.items} />
			</section>

			<Callout variant="note">
				<strong>{t.status.title}.</strong> {t.status.text}
			</Callout>

			<section aria-labelledby="explorar">
				<h2 id="explorar" className="mb-6 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.cards.title}</h2>
				<CardGrid items={cards} locale={locale} />
			</section>

			<ProseSection title={t.antecedentTitle} paragraphs={[t.antecedentText]}>
				<p><Link href={localizedPath("/cofradia/historia/aniversarios", locale)}>{t.antecedentLink}</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
