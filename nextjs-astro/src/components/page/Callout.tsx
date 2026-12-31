import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

interface Props {
	/** quote: cita con comillas rojas; note: aviso destacado. */
	variant?: "quote" | "note";
	/** Autor o fuente de la cita. */
	cite?: string;
	className?: string;
	children?: ReactNode;
}

export default function Callout({ variant = "quote", cite, className = "", children }: Props) {
	return variant === "quote" ? (
		<figure className={cx("callout-quote relative max-w-3xl py-2 sm:pl-14", className)}>
			<svg className="mb-4 h-7 w-9 text-brand-accent sm:absolute sm:left-0 sm:top-3 sm:mb-0" viewBox="0 0 36 28" fill="currentColor" aria-hidden="true"><path d="M0 28V17.2C0 7.9 4.6 2.2 13.7 0l1.6 3.4C10.3 5 7.7 8.2 7.4 13H14v15H0Zm21 0V17.2C21 7.9 25.6 2.2 34.7 0l1.6 3.4C31.3 5 28.7 8.2 28.4 13H35v15H21Z" /></svg>
			<blockquote className="font-garamond text-[1.65rem] italic leading-[1.3] text-brand-black dark:text-brand-pearl sm:text-[2rem]">
				{children}
			</blockquote>
			{cite && <figcaption className="mt-5 flex items-center gap-3 font-lato text-xs font-bold uppercase tracking-[0.18em] text-muted"><span aria-hidden="true" className="h-px w-8 bg-brand-accent"></span>{cite}</figcaption>}
		</figure>
	) : (
		<aside className={cx("max-w-3xl rounded-md border border-line bg-surface-2 px-6 py-5 font-lato text-base leading-7 text-brand-black/85 dark:text-brand-pearl/85", className)}>
			{children}
		</aside>
	);
}
