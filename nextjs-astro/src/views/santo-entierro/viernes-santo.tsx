import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, localizedPath, localizeHref, type Locale } from "@/lib/i18n";

const buttonClass =
	"inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 font-lato text-sm font-bold uppercase tracking-[0.12em] !text-brand-pearl !no-underline transition hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2";

export default function ViernesSanto({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.santoEntierro;
	const page = t.viernesSanto;
	const horario = t.itinerario;
	const cortejo = t.cortejo;
	const portadores = t.costaleros;
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/santo-entierro/viernes-santo"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage="palioNoche"
			image="palioNoche"
		>
			<ProseSection id="horario" title={horario.title} paragraphs={[horario.year.text]} />
			<section aria-labelledby="datos-salida" className="max-w-3xl">
				<h3 id="datos-salida" className="font-garamond text-2xl font-semibold text-brand-black dark:text-brand-pearl !normal-case">{horario.facts.title}</h3>
				<FactList
					className="mt-6"
					locale={locale}
					items={[
						{ term: horario.facts.terms.departure, value: horario.facts.values.departure },
						{ term: horario.facts.terms.place, value: horario.facts.values.place },
						{ term: horario.facts.terms.route, value: horario.facts.values.route },
						{ term: horario.facts.officialTerm, value: horario.facts.values.official },
						{ term: horario.facts.terms.arrival, value: horario.facts.values.arrival },
					]}
				/>
			</section>
			<ProseSection id="ver-la-procesion" title={horario.advice.title} paragraphs={[horario.advice.text]}>
				<p>
					<Link href={localizedPath("/actualidad/agenda", locale)}>{translations.cultos.calendario.agenda.link}</Link>
				</p>
			</ProseSection>
			<Figure image="alzada2010" locale={locale} className="max-w-3xl" />

			<ProseSection id="cortejo" title={cortejo.title} paragraphs={cortejo.order.paragraphs} />

			<ProseSection id="pasos" title={cortejo.pasos.title} paragraphs={cortejo.pasos.paragraphs}>
				<ul className="!mt-6 !ml-0 !list-none flex flex-wrap items-baseline gap-x-8 gap-y-3 !p-0">
					{cortejo.pasos.links.map((link) => (
						<li key={link.href} className="!m-0 !p-0 before:!content-none"><Link href={localizeHref(link.href, locale)}>{link.label} →</Link></li>
					))}
				</ul>
			</ProseSection>
			<ImageGallery images={["pasosInterior", "pasoVirgen2006"]} locale={locale} />

			<ProseSection id="portadores" title={portadores.quienes.title} paragraphs={portadores.quienes.paragraphs} />
			<section aria-labelledby="datos-pasos" className="max-w-3xl">
				<h3 id="datos-pasos" className="font-garamond text-2xl font-semibold text-brand-black dark:text-brand-pearl !normal-case">{portadores.datos.title}</h3>
				<FactList
					className="mt-6"
					locale={locale}
					items={[
						{ term: portadores.datos.terms.ensayos, value: portadores.datos.values.ensayos },
						{ term: portadores.datos.terms.plazas, value: portadores.datos.values.plazas },
						{ term: portadores.datos.terms.capataces, value: portadores.datos.values.capataces },
						{ term: portadores.datos.terms.cuota, value: portadores.datos.values.cuota },
					]}
				/>
			</section>
			<ProseSection id="apuntarse" title={portadores.apuntarse.title} paragraphs={portadores.apuntarse.paragraphs}>
				<p>
					<Link href={localizedPath("/contacto", locale)} className={buttonClass}>{portadores.apuntarse.contact}</Link>
				</p>
			</ProseSection>
			<Figure image="portadores" locale={locale} className="max-w-3xl" />

		</ContentPage>
	);
}
