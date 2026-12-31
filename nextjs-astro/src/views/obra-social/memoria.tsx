import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import { getTranslations, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export default function Memoria({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.memoria;
	const page = isLxxvVisible() ? t.lxxv : t.generic;
	return (
		<ContentPage
			title={translations.nav.labels.memoria}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/obra-social/memoria"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
		>
			<ProseSection title={t.cuentas.title} paragraphs={[t.cuentas.text]}>
				<Pending locale={locale} missing={t.cuentas.missing} />
			</ProseSection>
			{isLxxvVisible() && (
				<ProseSection title={t.becas.title} paragraphs={[t.becas.text]}>
					<Pending locale={locale} missing={t.becas.missing} />
				</ProseSection>
			)}
		</ContentPage>
	);
}
