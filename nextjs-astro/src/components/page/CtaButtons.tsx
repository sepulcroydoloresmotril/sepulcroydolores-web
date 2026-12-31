import Link from "next/link";
import { ctaPaths } from "@/data/navigation";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";

type CtaKey = keyof typeof ctaPaths;

interface Props {
	locale: Locale;
	/** Botones a mostrar y su orden. Por defecto: join, collaborate, contact. */
	show?: CtaKey[];
	className?: string;
}

export default function CtaButtons({ locale, show = ["join", "collaborate", "contact"], className = "" }: Props) {
	const t = getTranslations(locale);
	return (
		<div className={cx("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
			{show.map((key, index) => (
				<Link
					key={key}
					href={localizedPath(ctaPaths[key], locale)}
					className={cx(
						"inline-flex items-center justify-center min-h-11 py-2 font-lato text-base font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2",
						index === 0
							? "rounded-md bg-brand-red px-5 text-brand-pearl hover:bg-[#7d1518]"
							: "text-brand-accent underline underline-offset-4 dark:text-brand-accent",
					)}
				>
					{t.nav.cta[key]}
				</Link>
			))}
		</div>
	);
}
