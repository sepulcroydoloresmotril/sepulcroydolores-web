import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export default function Campanas({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.campanas;
	const page = isLxxvVisible() ? t.lxxv : t.generic;
	return (
		<ContentPage
			title={translations.nav.labels.campanas}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/obra-social/campanas"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
		>
			{page.sections.map((section, i) => <ProseSection key={i} title={section.title} paragraphs={section.paragraphs} />)}
			<p><Link href={localizedPath("/cofradia/grupo-joven", locale)}>{t.grupoJoven}</Link></p>
			<ProseSection title={t.agenda.title}>
				<Pending locale={locale} missing={t.agenda.missing} />
			</ProseSection>
		</ContentPage>
	);
}
