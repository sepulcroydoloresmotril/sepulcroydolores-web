import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import DonativosCheckout from "./DonativosCheckout";

export default function Colabora({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.colabora;
	const empresasParagraphs = isLxxvVisible() ? [t.empresas.text, t.empresas.lxxv] : [t.empresas.text];
	return (
		<ContentPage
			title={translations.nav.labels.colabora}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/obra-social/colabora"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection title={t.donativos.title} paragraphs={[t.donativos.text]}>
				<DonativosCheckout locale={locale} copy={t.donativos.form} />
				<p>
					<Link href={localizedPath("/contacto", locale)}>{t.donativos.bizum}</Link>
				</p>
			</ProseSection>
			<ProseSection title={t.empresas.title} paragraphs={empresasParagraphs} />
			<ProseSection title={t.contacto.title} paragraphs={[t.contacto.text]}>
				<p><Link href={localizedPath("/contacto", locale)}>{translations.obraSocial.common.contactLink}</Link></p>
			</ProseSection>
		</ContentPage>
	);
}
