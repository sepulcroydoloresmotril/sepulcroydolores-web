import { Fragment } from "react";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import ImageGallery from "@/components/page/ImageGallery";
import { getTranslations, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.parish;
	return contentPageMetadata({ title: page.title, metaTitle: `${page.title} | ${t.title}`, description: page.summary, keywords: t.meta.keywords, path: "/cofradia/sede-canonica/parroquia", locale, image: "claustral2026Altar" });
}

export default function Parroquia({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.sede;
	const page = t.parish;
	const sectionNav = page.sections.map((section) => ({ label: section.title, href: `#${section.id}` }));
	return (
		<ContentPage
			title={page.title}
			metaTitle={`${page.title} | ${t.title}`}
			description={page.summary}
			keywords={t.meta.keywords}
			path="/cofradia/sede-canonica/parroquia"
			locale={locale}
			lead={page.summary}
			heroImage="claustral2026Altar"
			image="claustral2026Altar"
			sectionNav={sectionNav}
		>
			{page.sections.map((section) => (
				<Fragment key={section.id}>
					<ProseSection id={section.id} title={section.title} paragraphs={section.paragraphs} />
					{section.id === "origen" && <Figure image="iglesiaExteriorHistorico" locale={locale} />}
					{section.id === "arquitectura" && <Figure image="planoPrimeraIglesiaMayor" locale={locale} className="max-w-3xl" />}
					{section.id === "fortaleza" && (
						<ImageGallery images={["iglesiaMayorPanelFortaleza", "iglesiaMayorPlazaArmas", "iglesiaMayorMatacanes"]} locale={locale} />
					)}
					{section.id === "crucero" && (
						<ImageGallery images={["plantaIglesiaMayor1937", "iglesiaMayorExteriorAntes1938", "fachadaNorteHistorica"]} locale={locale} />
					)}
					{section.id === "belluga" && (
						<ImageGallery images={["iglesiaMayorLinterna1930", "sermonExequiasBelluga1743"]} locale={locale} />
					)}
					{section.id === "musica" && <Figure image="organoHistorico" locale={locale} />}
					{section.id === "patrimonio" && (
						<ImageGallery images={["altarMayorHistorico", "retabloNazarenoHistorico", "capillaDoloresInterior"]} locale={locale} />
					)}
					{section.id === "devociones" && <Figure image="retabloAntiguaVirgen1935" locale={locale} />}
					{section.id === "salvador-huertas" && <Figure image="salvadorHuertasComunion" locale={locale} />}
					{section.id === "cofradia" && (
						<ImageGallery layout="paired" columns={2} images={["doloresRetablo", "iglesiaMayorNaveActual"]} locale={locale} />
					)}
					{section.id === "reconstruccion" && (
						<div className="space-y-8">
							<ImageGallery layout="paired" columns={2} images={["iglesiaTrasExplosion1938", "crucero1938", "iglesiaInteriorArchivo"]} locale={locale} />
							<ImageGallery images={["destruccionInterior1", "destruccionInterior2"]} locale={locale} />
						</div>
					)}
					{section.id === "interior" && <Figure image="interiorIglesiaMayor1960" locale={locale} className="max-w-3xl" />}
					{section.id === "anunciacion" && (
						<ImageGallery layout="paired" columns={2} images={["anunciacionArango", "iglesiaMayorAltarMayorActual"]} locale={locale} />
					)}
				</Fragment>
			))}
		</ContentPage>
	);
}
