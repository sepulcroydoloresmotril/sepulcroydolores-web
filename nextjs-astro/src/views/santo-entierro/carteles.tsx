import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Figure from "@/components/page/Figure";
import { getTranslations, type Locale } from "@/lib/i18n";
import { carteles } from "@/data/carteles";

export default function Carteles({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).santoEntierro;
	const page = t.carteles;
	const sorted = [...carteles].sort((a, b) => b.year - a.year);
	return (
		<ContentPage
			heroImage="cartel2026"
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/santo-entierro/carteles"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
		>
			{sorted.length === 0 ? (
				<ProseSection id="archivo" title={page.empty.title} paragraphs={[page.empty.text]}></ProseSection>
			) : (
				<ProseSection id="archivo" title={page.list.title}>
					<ul className="grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
						{sorted.map((cartel) => (
							<li key={cartel.year}>
								{cartel.image && <Figure image={cartel.image} locale={locale} caption={false} />}
								<p className="mt-3 font-garamond text-2xl font-semibold text-brand-accent">{cartel.year}</p>
								{cartel.title && <p className="font-lato text-brand-black/80 dark:text-brand-pearl/80">{cartel.title[locale]}</p>}
								{cartel.author && (
									<p className="font-lato text-sm text-brand-black/70 dark:text-brand-pearl/60">
										{page.list.authorLabel}: {cartel.author}
									</p>
								)}
							</li>
						))}
					</ul>
				</ProseSection>
			)}
		</ContentPage>
	);
}
