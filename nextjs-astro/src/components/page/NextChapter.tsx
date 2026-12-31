/** Enlace destacado al capítulo siguiente de una serie (p. ej. Historia). */
import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/i18n";

interface Props {
	href: string;
	title: string;
	locale: Locale;
}

export default function NextChapter({ href, title, locale }: Props) {
	const label = locale === "en" ? "Next chapter" : "Siguiente capítulo";
	return (
		<Link
			href={localizedPath(href, locale)}
			className="group flex items-center justify-between gap-6 border-y border-line py-6 !no-underline transition hover:border-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
		>
			<span>
				<span className="block font-lato text-xs font-bold uppercase tracking-[0.2em] text-muted">{label}</span>
				<span className="mt-2 block font-garamond text-2xl font-semibold leading-tight text-brand-black transition group-hover:text-brand-accent dark:text-brand-pearl dark:group-hover:text-brand-accent sm:text-3xl">{title}</span>
			</span>
			<svg aria-hidden="true" className="h-7 w-7 shrink-0 text-brand-accent transition-transform duration-500 group-hover:translate-x-1.5" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14h22M17 6l8 8-8 8" /></svg>
		</Link>
	);
}
