import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import Callout from "@/components/page/Callout";
import Figure from "@/components/page/Figure";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";

export default function Conferencias({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.conferencias;
	const h = "font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight";
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/conferencias"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="retratoBelluga1762"
			image="retratoBelluga1762"
		>
			<Callout variant="note">{translations.lxxv.common.programNote}</Callout>
			<ol className="list-none space-y-6 p-0">
				{
					t.talks.map((talk, i) => (
						<li key={i} className="max-w-3xl rounded-md border border-line bg-surface p-6">
							<h2 className={h}>{talk.title}</h2>
							<p className="mt-3 font-lato leading-7 text-brand-black/80 dark:text-brand-pearl/80">{talk.text}</p>
							<p className="mt-3 font-lato text-sm text-brand-black/75 dark:text-brand-pearl/75">
								<strong>{t.labels.speaker}:</strong> {talk.speaker}
							</p>
							<p className="mt-2 font-lato text-sm text-brand-black/75 dark:text-brand-pearl/75">
								<strong>{t.labels.date}:</strong> <Pending locale={locale} inline />
							</p>
						</li>
					))
				}
			</ol>
			<Pending locale={locale} missing={t.pendingMissing} />
			<Figure image="dibujoCapillaDolores1929" locale={locale} />
			<ProseSection title={t.antecedentTitle} paragraphs={[t.antecedentText]}>
				<p><Link href={localizedPath("/cofradia/historia/aniversarios", locale)}>{t.antecedentLink}</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
