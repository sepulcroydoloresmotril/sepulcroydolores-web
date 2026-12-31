import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import { images } from "@/data/images";
import { getMainMenu } from "@/data/navigation";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import RequestedPath from "./RequestedPath";

/**
 * Vista de src/pages/404.astro. `requestedPath`: la ruta pedida originalmente (Astro: Astro.originPathname),
 * que llega del proxy en la cabecera x-requested-path. Sin ella (global-not-found) se toma del navegador.
 */
export default function NotFoundView({ locale, requestedPath }: { locale: Locale; requestedPath?: string }) {
	const path = requestedPath?.replace(/(.)\/+$/, "$1");
	const t = getTranslations(locale);
	const copy = t.notFound;
	const sections = getMainMenu(locale).filter((item) => item.key !== "home");
	const hero = images.pasoSepulcro2006;
	let requested = path;
	if (path !== undefined) {
		try { requested = decodeURI(path); } catch { /* ruta mal codificada: se muestra tal cual */ }
	}

	return (
		<PageShell locale={locale} header footer path={path}>
			<main id="contenido" className="surface-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-brand-black text-brand-pearl">
				<Image
					src={hero.src}
					alt=""
					fill
					priority
					sizes="100vw"
					className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
				/>
				<div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-black/80 via-brand-black/75 to-brand-black"></div>
				<span aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-0 -z-10 select-none font-garamond text-[clamp(10rem,32vw,26rem)] font-semibold leading-none text-brand-pearl/[0.04]">404</span>

				<div className="mx-auto w-full max-w-5xl px-6 pb-20 pt-36 sm:px-10 lg:pt-44">
					<p className="font-lato text-xs font-bold uppercase tracking-[0.28em] text-brand-accent sm:text-sm">{copy.eyebrow}</p>
					<h1 className="mt-5 max-w-3xl font-garamond !normal-case tracking-tight text-brand-pearl !text-[clamp(2.4rem,6vw,4.5rem)] !leading-[1.02]">{copy.title}</h1>
					<div className="mt-8 h-px w-24 bg-brand-accent"></div>
					<p className="mt-8 max-w-2xl font-lato text-lg leading-8 text-brand-pearl/85 sm:text-xl">{copy.lead}</p>

					<p className="mt-6 max-w-2xl break-all font-lato text-sm text-brand-pearl/80">
						<span className="sr-only">{copy.requested}: </span>
						{requested !== undefined ? <code className="bg-brand-black/80 px-2 py-1">{requested}</code> : <RequestedPath />}
					</p>

					<div className="mt-10 flex flex-col gap-3 sm:flex-row">
						<Link href={localizedPath("/", locale)} className="inline-flex items-center justify-center rounded-full bg-brand-red px-7 py-3 font-lato text-sm font-bold uppercase tracking-[0.14em] text-brand-pearl transition hover:bg-brand-red/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black">{copy.home}</Link>
						<Link href={localizedPath("/contacto", locale)} className="inline-flex items-center justify-center rounded-full border border-brand-pearl/40 px-7 py-3 font-lato text-sm font-bold uppercase tracking-[0.14em] text-brand-pearl transition hover:border-brand-accent hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent">{copy.contact}</Link>
					</div>

					<nav aria-labelledby="not-found-sections" className="mt-16 border-t border-brand-pearl/15 pt-8">
						<h2 id="not-found-sections" className="font-lato !text-xs font-bold uppercase tracking-[0.22em] text-brand-pearl/60">{copy.sections}</h2>
						<ul className="mt-5 flex flex-wrap gap-2">
							{sections.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className="inline-flex rounded-full border border-line px-4 py-2 font-lato text-sm text-brand-pearl/90 transition hover:border-brand-accent hover:bg-brand-pearl/10 hover:text-brand-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent">{item.label}</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</main>
		</PageShell>
	);
}
