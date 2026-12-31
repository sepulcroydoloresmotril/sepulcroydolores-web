import Figure from "./Figure";
import type { ImageKey } from "@/data/images";
import type { Locale } from "@/lib/i18n";
import { cx } from "@/lib/cx";

interface Props {
	images: ImageKey[];
	locale: Locale;
	title?: string;
	columns?: 2 | 3;
	class?: string;
}

export default function Gallery({ images, locale, title, columns = 3, class: className = "" }: Props) {
	const grid = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
	return (
		<section className={cx("space-y-6", className)}>
			{title && <h2 className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{title}</h2>}
			<div className={cx("grid gap-6", grid)}>
				{images.map((image) => (
					<Figure key={image} image={image} locale={locale} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" widths={[360, 640, 900]} />
				))}
			</div>
		</section>
	);
}
