import Link from "next/link";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import type { AgendaEvent } from "@/data/agenda";

interface Props {
	events: AgendaEvent[];
	locale: Locale;
}

export default function EventList({ events, locale }: Props) {
	const t = getTranslations(locale).actualidad;
	const intl = locale === "en" ? "en-GB" : "es-ES";
	const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleDateString(intl, { timeZone: "UTC", ...opts });
	const linkClass = "underline-offset-4 hover:text-brand-accent hover:underline dark:hover:text-brand-accent";
	return (
		<ul className="list-none space-y-4 p-0">
			{events.map((event) => {
				const start = new Date(event.date);
				const dayLabel = event.endDate
					? `${fmt(event.date, { day: "numeric", month: "short" })} – ${fmt(event.endDate, { day: "numeric", month: "short" })}`
					: fmt(event.date, { weekday: "long", day: "numeric", month: "long" });
				const href = event.href ? localizeHref(event.href, locale) : undefined;
				return (
					<li key={`${event.date}-${event.title.es}`} className="flex gap-4 border-t border-line py-5 sm:gap-6">
						<time dateTime={event.date} className="flex w-16 shrink-0 flex-col items-center self-start justify-center bg-brand-red px-2 py-3 text-brand-pearl">
							<span className="font-garamond text-3xl font-semibold leading-none">{start.getUTCDate()}</span>
							<span className="mt-1 font-lato text-[0.65rem] font-bold uppercase tracking-[0.16em]">{fmt(event.date, { month: "short" })}</span>
						</time>
						<div className="min-w-0 flex-1">
							<p className="font-lato text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-accent">
								{t.categories[event.category]}
							</p>
							<h3 className="mt-1 font-garamond !text-2xl !normal-case !leading-tight font-semibold text-brand-black dark:text-brand-pearl">
								{href ? (
									href.startsWith("/") && !href.startsWith("//") ? (
										<Link href={href} className={linkClass}>
											{event.title[locale]}
										</Link>
									) : (
										<a href={href} className={linkClass}>
											{event.title[locale]}
										</a>
									)
								) : (
									event.title[locale]
								)}
							</h3>
							<p className="mt-1 font-lato text-sm text-brand-black/70 dark:text-brand-pearl/70">
								{dayLabel}
								{event.time ? ` · ${event.time}` : ""}
								{event.place ? ` · ${event.place[locale]}` : ""}
							</p>
							{event.description && <p className="mt-2 font-lato text-sm leading-7 text-brand-black/80 dark:text-brand-pearl/80">{event.description[locale]}</p>}
						</div>
					</li>
				);
			})}
		</ul>
	);
}
