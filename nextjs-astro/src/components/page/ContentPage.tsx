import type { CSSProperties, ReactNode } from "react";
import { getImageProps } from "next/image";
import type { Metadata } from "next";
import { branding } from "@/data/siteImages";
import PageShell from "@/components/layout/PageShell";
import Breadcrumbs from "./Breadcrumbs";
import SectionNav from "./SectionNav";
import { withAutoToc, withScriptSlot } from "./autoToc";
import PhotoViewer from "./PhotoViewer";
import { images, type ImageKey } from "@/data/images";
import { getBreadcrumbs, getSectionNav, type NavLink } from "@/data/navigation";
import { isImageVisible } from "@/lib/images";
import { localizedPath, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { sharedTransitionStyle } from "@/lib/sharedTransitionStyle";
import s from "./ContentPage.module.css";

export interface ContentPageProps {
	/** Título visible (h1). */
	title: string;
	/** Título completo para <title> y redes; por defecto, el mismo que title. */
	metaTitle?: string;
	description: string;
	keywords: string;
	/** Ruta española de la página (sin /en), p. ej. "/titulares/cristo-yacente". */
	path: string;
	locale: Locale;
	/** Imagen para Open Graph: clave del registro o URL. */
	image?: ImageKey | string;
	/** Texto pequeño sobre el título (sección, fecha…). */
	eyebrow?: string;
	/** Entradilla bajo el título. */
	lead?: string;
	/** Clave del registro para la imagen de fondo de la cabecera. */
	heroImage?: ImageKey;
	/** object-position de la foto de cabecera (por defecto "center 25%"). */
	heroPosition?: string;
	/** Si se omite, se calculan desde path con data/navigation.ts. */
	breadcrumbs?: NavLink[];
	/** Si se omite, se calcula desde path. Una lista vacía utiliza la navegación de la sección. */
	sectionNav?: NavLink[];
	/**
	 * Mantiene la columna lateral aunque el menú tenga uno o ningún apartado. Para páginas
	 * con filtros, donde el número de apartados cambia y el contenido no debe saltar.
	 */
	keepSide?: boolean;
	children?: ReactNode;
}

/** URL del optimizador de Next para un ancho dado (el 1x que elegiría next/image). */
function optimizedUrl(src: Parameters<typeof getImageProps>[0]["src"], width: number, quality: number): string {
	const { props } = getImageProps({ src, alt: "", width, quality });
	return props.srcSet?.split(", ")[0].split(" ")[0] ?? props.src;
}

/** Imagen og:image tal como la resolvía ContentPage.astro (clave del registro, URL o portada por defecto). */
function resolveOgImage(image: ImageKey | string | undefined): string {
	if (image && image in images) {
		const key = image as ImageKey;
		if (isImageVisible(key)) return SITE_URL + optimizedUrl(images[key].src, 1200, 75);
		return "/img/social/portada.webp";
	}
	return image ?? "/img/social/portada.webp";
}

/** Metadatos de la página: los mismos valores que ContentPage pasaba a Layout. Úsalo en `generateMetadata`. */
export function contentPageMetadata({ title, metaTitle, description, keywords, path, locale, image }: Pick<ContentPageProps, "title" | "metaTitle" | "description" | "keywords" | "path" | "locale" | "image">): Metadata {
	return buildMetadata({ title: metaTitle ?? title, description, keywords, image: resolveOgImage(image), path, locale });
}

// Coincide con el CSS: ancho completo en móvil y 48vw desde 900px.
// Cada intervalo ofrece una sola resolución según el espacio de la cabecera.
const heroWidths = [320, 480, 640, 800, 960, 1280];

export default function ContentPage({ title, metaTitle, description, keywords, path, locale, image, eyebrow, lead, heroImage, heroPosition, breadcrumbs, sectionNav, keepSide = false, children }: ContentPageProps) {
	void metaTitle; void description; void keywords; void image; // solo para metadatos (contentPageMetadata)
	const crumbs = breadcrumbs ?? getBreadcrumbs(path, locale);
	const sideNav = sectionNav?.length ? sectionNav : getSectionNav(path, locale);
	const hero = heroImage && isImageVisible(heroImage) ? images[heroImage] : undefined;
	const heroVariants = hero ? heroWidths.map((width, index) => {
		const previous = heroWidths[index - 1] ?? 0;
		const last = index === heroWidths.length - 1;
		const media: string[] = [];
		if (previous < 900) {
			media.push(["(width < 900px)", ...(previous ? [`(width > ${previous}px)`] : []),
				...(last ? [] : [`(width <= ${width}px)`])].join(" and "));
		}
		if (last || width / 0.48 >= 900) {
			media.push(["(width >= 900px)", ...(previous ? [`(width > ${previous / 0.48}px)`] : []),
				...(last ? [] : [`(width <= ${width / 0.48}px)`])].join(" and "));
		}
		const w = Math.min(hero.src.width, width);
		return { src: optimizedUrl(hero.src, w, 82), width: w, media: media.join(", ") };
	}) : [];
	const heroAsset = heroVariants.at(-1);

	/* Sin subpáginas: el menú lateral muestra los apartados (h2) de la propia página. */
	// Antes de expandir el índice automático (que ya expande PhotoViewer).
	const slotted = withScriptSlot(children, (type) => type === PhotoViewer);
	let body: ReactNode = slotted;
	let sideItems: NavLink[] = sideNav;
	if (sectionNav === undefined && sideNav.length === 0) {
		const auto = withAutoToc(slotted);
		body = auto.body;
		sideItems = auto.toc;
	}
	const hasSide = keepSide || sideItems.length > 0;

	return (
		<PageShell locale={locale} header footer>
			{heroVariants.map(({ src, media }) => <link key={media} rel="preload" as="image" href={src} media={media} fetchPriority="high" />)}
			<main id="contenido">
				<header className={cx("hero", s.hero, "with-image", s.withImage, "surface-dark relative bg-brand-black text-brand-pearl")}>
					<div className={cx("hero-text", s.heroText, "mx-auto w-full max-w-site-x px-6 pb-10 pt-28 sm:px-10 lg:px-12 lg:pb-14")}>
						<Breadcrumbs items={crumbs} locale={locale} onDark className="mb-8" />
						<div className={cx("hero-copy", s.heroCopy)}>
							<h1 className={cx("hero-title", s.heroTitle, "max-w-[20ch] font-garamond !normal-case tracking-[-0.015em]")} data-vt="hero" style={sharedTransitionStyle(path, "titulo")}>{title}</h1>
							{eyebrow && !crumbs.some(crumb => crumb.label === eyebrow) && eyebrow !== title && (
								<p className="mt-4 font-lato text-sm font-bold uppercase tracking-[0.16em] text-brand-accent">{eyebrow}</p>
							)}
							<span aria-hidden="true" className="mt-8 block h-px w-16 bg-brand-accent"></span>
							{lead && <p className="mt-8 max-w-[52ch] text-lg leading-8 text-brand-pearl/80">{lead}</p>}
						</div>
					</div>
					{hero && heroAsset ? (
						<figure className={cx("hero-figure", s.heroFigure, { emblem: heroImage === "escudoCofradia", [s.emblem]: heroImage === "escudoCofradia" })} data-vt="hero" style={sharedTransitionStyle(path, "foto")}>
							<picture>
								{heroVariants.map(({ src, media }) => <source key={media} media={media} srcSet={src} />)}
								<img
									src={heroAsset.src}
									alt={hero.alt[locale]}
									width={heroAsset.width}
									height={Math.round(heroAsset.width * hero.src.height / hero.src.width)}
									loading="eager" fetchPriority="high" decoding="async"
									className={cx("hero-image", s.heroImage)}
									style={heroPosition ? ({ objectPosition: heroPosition } as CSSProperties) : undefined}
								/>
							</picture>
							<figcaption className={cx("hero-caption", s.heroCaption)}>{hero.caption[locale]}</figcaption>
						</figure>
					) : (
						/* Sin foto: el mismo hueco, con el escudo delineado como marca de agua. */
						<div className={cx("hero-figure", s.heroFigure, "hero-placeholder", s.heroPlaceholder)} aria-hidden="true">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={branding.contorno.src} alt="" width="640" height="640" className={cx("hero-watermark", s.heroWatermark)} />
						</div>
					)}
				</header>

				<div className={cx("page-surface", s.pageSurface)}>
					<div className={cx("mx-auto w-full max-w-site-x px-6 py-12 sm:px-10 sm:py-16 lg:px-12", { "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12": hasSide })}>
						{hasSide && (
							<aside className="mb-10 lg:mb-0">
								<SectionNav items={sideItems} locale={locale} minItems={1} className="lg:sticky lg:top-40" currentPath={localizedPath(path, locale)} />
							</aside>
						)}
						<div className={cx("page-body", s.pageBody, "min-w-0 space-y-14")}>{body}</div>
					</div>
				</div>
			</main>
		</PageShell>
	);
}
