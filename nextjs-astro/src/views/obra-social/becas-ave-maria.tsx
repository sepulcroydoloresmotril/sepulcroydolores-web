import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function BecasAveMaria({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.becas;
	return (
		<ContentPage
			title={translations.nav.labels.becas}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/obra-social/becas-ave-maria"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection title={t.what.title} paragraphs={t.what.paragraphs} />
			<ProseSection title={t.covers.title}>
				<Pending locale={locale} missing={t.covers.missing} />
			</ProseSection>
			<ProseSection title={t.how.title}>
				<Pending locale={locale} missing={t.how.missing} />
			</ProseSection>
			<ProseSection title={t.delivered.title}>
				<Pending locale={locale} missing={t.delivered.missing} />
			</ProseSection>
		</ContentPage>
	);
}
