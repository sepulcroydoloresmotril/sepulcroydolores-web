/**
 * Plantilla común de las páginas de titulares: ficha + secciones en el mismo orden
 * (historia, la imagen, autor, cultos…). El contenido vive en src/locales/{es,en}/titulares.ts.
 */
import { Fragment } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import ContentPage, { contentPageMetadata } from "./ContentPage";
import ProseSection from "./ProseSection";
import FactList, { type Fact } from "./FactList";
import Figure from "./Figure";
import Gallery from "./Gallery";
import type { ImageKey } from "@/data/images";
import { isLxxvVisible } from "@/lib/lxxv";
import { localizeHref, type Locale } from "@/lib/i18n";

export interface TitularSection {
	id: string;
	title: string;
	paragraphs: string[];
	/** Imágenes que acompañan a la sección, tras el texto. */
	images?: string[];
	/** Galería en cuadrícula, tras el texto. */
	gallery?: string[];
	/** Imágenes verticales en fila, sin recorte (p. ej. orfebrería). */
	figures?: string[];
	links?: { label: string; href: string }[];
	/** Solo con SHOW_LXXV_ANIVERSARIO activa. */
	lxxv?: boolean;
}

export interface TitularContent {
	title: string;
	eyebrow: string;
	lead: string;
	meta: { title: string; description: string; keywords: string };
	facts: { title: string; items: Fact[] };
	sections: TitularSection[];
}

interface Props {
	page: TitularContent;
	path: string;
	locale: Locale;
	heroImage?: ImageKey;
}

/** Metadatos de la página: usar en `generateMetadata` de la ruta. */
export function titularPageMetadata({ page, path, locale, heroImage }: Props): Metadata {
	return contentPageMetadata({ title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path, locale, image: heroImage });
}

export default function TitularPage({ page, path, locale, heroImage }: Props) {
	const sections = page.sections.filter((section) => !section.lxxv || isLxxvVisible());
	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path={path}
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
			heroImage={heroImage}
			image={heroImage}
		>
			<section aria-labelledby="ficha-title" className="max-w-3xl">
				<h2 id="ficha-title" className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight">{page.facts.title}</h2>
				<FactList className="mt-6" locale={locale} items={page.facts.items} />
			</section>

			{sections.map((section) => (
				<Fragment key={section.id}>
					<ProseSection id={section.id} title={section.title} paragraphs={section.paragraphs}>
						{section.links && section.links.length > 0 && (
							<ul className="!mt-6 !ml-0 !list-none flex flex-wrap items-baseline gap-x-8 gap-y-3 !p-0">
								{section.links.map((link) => {
									const href = localizeHref(link.href, locale);
									return (
										<li key={link.href} className="!m-0 !p-0 before:!content-none">
											{href.startsWith("/") ? <Link href={href}>{link.label} →</Link> : <a href={href}>{link.label} →</a>}
										</li>
									);
								})}
							</ul>
						)}
					</ProseSection>
					{section.images?.map((image) => (
						<Figure key={image} image={image as ImageKey} locale={locale} class="max-w-3xl" />
					))}
					{section.figures && section.figures.length > 0 && (
						<div className="grid max-w-4xl gap-8 sm:grid-cols-2">
							{section.figures.map((image) => (
								<Figure key={image} image={image as ImageKey} locale={locale} sizes="(min-width: 1024px) 440px, (min-width: 640px) 45vw, 100vw" widths={[440, 720, 960]} />
							))}
						</div>
					)}
					{section.gallery && section.gallery.length > 0 && <Gallery images={section.gallery as ImageKey[]} locale={locale} />}
				</Fragment>
			))}
		</ContentPage>
	);
}
