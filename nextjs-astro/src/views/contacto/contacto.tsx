import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function ContactoPage({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.contacto;
	const email = "secretaria@sepulcroydoloresmotril.es";
	const additionalEmail = "cofradiasepulcroydoloresmotril@gmail.com";
	const mailto = `mailto:${email}?subject=${encodeURIComponent(t.form.subject)}`;
	// Centro de Motril (sin marcador): la ubicación exacta se busca con el enlace inferior.
	const mapSrc = "https://www.openstreetmap.org/export/embed.html?bbox=-3.5235%2C36.7420%2C-3.5125%2C36.7485&layer=mapnik";
	const mapLink = "https://www.openstreetmap.org/search?query=Iglesia%20Mayor%20de%20la%20Encarnaci%C3%B3n%2C%20Motril";

	return (
		<ContentPage
			title={translations.nav.labels.contacto}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/contacto"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<section aria-labelledby="donde" className="max-w-3xl">
				<h2 id="donde" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.address.title}</h2>
				<FactList
					className="mt-6"
					locale={locale}
					items={[
						{ term: t.address.domicileLabel, value: t.address.domicile },
						{ term: t.address.seatLabel, value: t.address.seat },
						{ term: t.emails.official, value: email, href: `mailto:${email}` },
						{ term: t.emails.additional, value: additionalEmail, href: `mailto:${additionalEmail}` },
						{ term: t.phone.label },
					]}
				/>
			</section>

			<ProseSection id="escribanos" title={t.form.title} paragraphs={[t.form.text]}>
				<p>
					<a
						href={mailto}
						className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 font-lato text-sm font-bold uppercase tracking-[0.12em] !text-brand-pearl !no-underline transition hover:bg-brand-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
					>
						{t.form.button}
					</a>
				</p>
			</ProseSection>

			<ProseSection id="mapa" title={t.map.title} paragraphs={[t.map.text]}>
				<div className="overflow-hidden rounded-md border border-line">
					<iframe title={t.map.iframeTitle} src={mapSrc} loading="lazy" referrerPolicy="no-referrer" className="block h-80 w-full sm:h-96"></iframe>
				</div>
				<p className="text-sm">
					<a href={mapLink} target="_blank" rel="noopener">{t.map.open}</a>
					<span className="text-brand-black/70 dark:text-brand-pearl/70"> · {t.map.attribution}</span>
				</p>
			</ProseSection>
		</ContentPage>
	);
}
