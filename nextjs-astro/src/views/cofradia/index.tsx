import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import CtaButtons from "@/components/page/CtaButtons";
import { getTranslations, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.index;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia", locale, image: "escudoCofradia" });
}

export default function CofradiaIndex({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.cofradia.index;
	const labels = translations.nav.labels;
	const c = t.cards;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="alzada2010"
			image="escudoCofradia"
		>
			<ProseSection id="quienes-somos" title={t.about.title} paragraphs={t.about.paragraphs} />

			<section aria-labelledby="paginas">
				<h2 id="paginas" className="mb-6 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{t.pagesTitle}</h2>
				<CardGrid
					locale={locale}
					items={[
						{ title: labels.historia, summary: c.historia, href: "/cofradia/historia", image: "iglesiaMayorExterior" },
						{ title: labels.sedeCanonica, summary: c.sede, href: "/cofradia/sede-canonica", image: "iglesiaMayorExterior2025" },
						{ title: labels.junta, summary: c.junta, href: "/cofradia/junta-de-gobierno", image: "grupo1958" },
						{ title: labels.hermanosMayores, summary: c.hermanosMayores, href: "/cofradia/junta-de-gobierno/hermanos-mayores", image: "grupo1948" },
						{ title: labels.fines, summary: c.fines, href: "/cofradia/fines", image: "horaSantaCustodia" },
						{ title: labels.titulosHonores, summary: c.titulos, href: "/cofradia/titulos-y-honores", image: "medallaHermanoHonor1961" },
						{ title: labels.heraldica, summary: c.heraldica, href: "/cofradia/heraldica", image: "escudoCofradia", fit: "contain" },
						{ title: labels.grupoJoven, summary: c.grupoJoven, href: "/cofradia/grupo-joven", image: "horaSantaVelas" },
						{ title: labels.hazteHermano, summary: c.hazte, href: "/cofradia/hazte-hermano", image: "portadores" },
					]}
				/>
			</section>

			<CtaButtons locale={locale} />
		</ContentPage>
	);
}
