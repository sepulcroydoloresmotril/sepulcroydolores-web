import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import "./ProseSection.css";

interface Props {
	title?: string;
	/** Párrafos (texto plano). También puedes pasar children para HTML propio. */
	paragraphs?: string[];
	/** Ancla (id) de la sección. */
	id?: string;
	/** Nivel del encabezado (por defecto 2). */
	level?: 2 | 3;
	className?: string;
	children?: ReactNode;
}

export default function ProseSection({ title, paragraphs = [], id, level = 2, className = "", children }: Props) {
	const Heading = `h${level}` as "h2" | "h3";
	const headingId = id && title ? `${id}-title` : undefined;
	return (
		<section id={id} aria-labelledby={headingId} className={cx("prose-section max-w-3xl", className)}>
			{title && (
				<Heading
					id={headingId}
					className={cx(
						"font-garamond font-semibold text-brand-black dark:text-brand-pearl",
						level === 2 ? "!normal-case !text-3xl sm:!text-4xl !leading-tight" : "!normal-case !text-2xl !leading-tight",
					)}
				>
					{title}
				</Heading>
			)}
			<div className={cx("space-y-5 font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80 sm:text-lg sm:leading-8", { "mt-5": title })}>
				{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
				{children}
			</div>
		</section>
	);
}
