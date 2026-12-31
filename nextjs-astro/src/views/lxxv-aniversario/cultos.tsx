import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import Figure from "@/components/page/Figure";
import Callout from "@/components/page/Callout";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function Cultos({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.cultos;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/cultos"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="altarBendicionDolorosa1952"
			image="altarBendicionDolorosa1952"
		>
			<Callout variant="note">{translations.lxxv.common.programNote}</Callout>
			{
				t.sections.map((section, i) => (
					<div key={i}>
						<p className="mb-2 font-lato text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{section.date}</p>
						<ProseSection title={section.title} paragraphs={section.paragraphs} id={section.id} />
					</div>
				))
			}
			<Figure image="primeraSalidaDolorosa1952" locale={locale} />
			<section>
				<h2 className="mb-4 font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-2xl !leading-tight">{t.pendingTitle}</h2>
				<Pending locale={locale} missing={t.pendingMissing} />
			</section>
		</ContentPage>
	);
}
