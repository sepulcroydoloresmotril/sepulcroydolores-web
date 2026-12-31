import Image from "next/image";
import { conferencePhotos, speakerPhotos, institutionLogos } from "@/data/siteImages";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import ImageGallery from "@/components/page/ImageGallery";
import FactList from "@/components/page/FactList";
import { getTranslations, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";

const path = "/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024";

export function conferenciasMetadata(locale: Locale) {
	const t = getTranslations(locale).conferences;
	return contentPageMetadata({ title: t.hero.title + " 2024", metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path, locale, image: "/img/social/og-image-conferencias.jpg" });
}

export default function Conferencias2024({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).conferences;
	const placeUrl = "http://www.motril.es/index.php?id=652";
	const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Centro+de+Arte+Jos%C3%A9+Hern%C3%A1ndez+Quero+Motril";
	const h2 = "font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl sm:!text-4xl !leading-tight";
	const h3 = "font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight";
	const body = "font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80";
	return (
		<ContentPage
			title={t.hero.title + " 2024"}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path={path}
			locale={locale}
			eyebrow={t.hero.eyebrow}
			heroImage="primeraSalidaYacente1948"
			image="/img/social/og-image-conferencias.jpg"
		>
			<ProseSection id="motivacion" title={t.background.title} paragraphs={t.background.paragraphs} />

			<ImageGallery images={["charla2024a", "charla2024b"]} locale={locale} />

			<section aria-labelledby="ponencias-title" className="max-w-4xl space-y-8">
				<h2 id="ponencias-title" className={h2}>{t.lectures.title}</h2>
				<ol className="space-y-10">
					{t.lectures.items.map((lecture, index) => (
						<li key={index} className="grid gap-6 border-t border-line pt-8 sm:grid-cols-[12rem_minmax(0,1fr)]">
							<picture className="block overflow-hidden rounded-xl">
								<Image src={conferencePhotos[lecture.image.name]} quality={82} sizes="(min-width: 640px) 192px, 100vw" alt={lecture.image.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
							</picture>
							<div>
								<p className="font-lato text-xs font-bold uppercase tracking-[0.2em] text-brand-accent">{lecture.date} · {lecture.time}</p>
								<h3 className={cx(h3, "mt-2")}>{lecture.title}</h3>
								<p className="mt-1 font-lato text-sm font-bold text-brand-black/70 dark:text-brand-pearl/70">{lecture.speaker}</p>
								<div className={cx(body, "mt-4 space-y-3")}>
									{lecture.description.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
								</div>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section aria-labelledby="ponentes-title" className="max-w-5xl space-y-6">
				<h2 id="ponentes-title" className={h2}>{t.speakers.title}</h2>
				<p className={body}>{t.speakers.description}</p>
				<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{t.speakers.items.map((speaker, index) => (
						<li key={index} className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
							<picture className="block">
								<Image src={speakerPhotos[speaker.img]} quality={82} sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" alt={speaker.alt} loading="lazy" className="aspect-square w-full object-cover object-top" />
							</picture>
							<div className="flex-1 p-5 sm:p-6">
								<h3 className={h3}>{speaker.name}</h3>
								<p className="mt-1 font-lato text-xs font-bold uppercase tracking-[0.14em] text-brand-accent">{speaker.title}</p>
								<div className="mt-4 space-y-3 font-lato text-sm leading-7 text-brand-black/75 dark:text-brand-pearl/75">
									{speaker.description.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
								</div>
							</div>
						</li>
					))}
				</ul>
			</section>

			<section aria-labelledby="lugar-title" className="max-w-3xl space-y-6">
				<h2 id="lugar-title" className={h2}>{t.location.title}</h2>
				<p className={body}>{t.location.description}</p>
				<FactList
					locale={locale}
					items={[
						{ term: t.location.venue, value: t.location.venueSubtitle, href: placeUrl },
						{ term: t.location.title, value: t.location.address, href: mapsUrl },
					]}
				/>
			</section>

			<section aria-labelledby="gracias-title" className="max-w-3xl space-y-6">
				<h2 id="gracias-title" className={h2}>{t.acknowledgements.title}</h2>
				<ul className="flex flex-wrap items-center gap-10">
					<li>
						<a href="http://www.motril.es/index.php?id=152" target="_blank" rel="noopener" className="flex items-center gap-4">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={institutionLogos.cultura.src} alt={t.acknowledgements.cultureAlt} className="h-16 w-auto" loading="lazy" />
							<span className="font-lato text-sm font-bold text-brand-black/80 dark:text-brand-pearl/80">{t.acknowledgements.cultureName}</span>
						</a>
					</li>
					<li>
						<a href="http://www.motril.es" target="_blank" rel="noopener" className="flex items-center gap-4">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={institutionLogos.ayuntamiento.src} alt={t.acknowledgements.councilAlt} className="h-16 w-auto" loading="lazy" />
							<span className="font-lato text-sm font-bold text-brand-black/80 dark:text-brand-pearl/80">{t.acknowledgements.councilName}</span>
						</a>
					</li>
				</ul>
			</section>
		</ContentPage>
	);
}
