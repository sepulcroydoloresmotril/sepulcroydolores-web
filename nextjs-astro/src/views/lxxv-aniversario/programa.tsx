import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import Timeline from "@/components/page/Timeline";
import Callout from "@/components/page/Callout";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export default function Programa({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.programa;
	const note = translations.lxxv.common.programNote;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/programa"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="altarBendicionDolorosa1952"
			image="altarBendicionDolorosa1952"
		>
			<Callout variant="note">{note}</Callout>
			{
				t.axes.map((axis) => (
					<section key={axis.id} id={axis.id} aria-labelledby={`${axis.id}-title`}>
						<h2 id={`${axis.id}-title`} className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{axis.title}</h2>
						<p className="mt-3 mb-8 max-w-3xl font-lato leading-7 text-brand-black/80 dark:text-brand-pearl/80">{axis.intro}</p>
						<Timeline items={axis.items} />
						{axis.href !== "/lxxv-aniversario/programa" && (
							<p className="mt-6 font-lato text-sm">
								<Link href={localizedPath(axis.href, locale)}>{t.goTo}</Link>
							</p>
						)}
					</section>
				))
			}
		</ContentPage>
	);
}
