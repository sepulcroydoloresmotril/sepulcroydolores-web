import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export default function JesusAbandonado({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial.jesusAbandonado;
	const collabParagraphs = isLxxvVisible() ? [...t.collab.paragraphs, ...t.collab.lxxv] : t.collab.paragraphs;
	return (
		<ContentPage
			title={translations.nav.labels.jesusAbandonado}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/obra-social/jesus-abandonado"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection title={t.collab.title} paragraphs={collabParagraphs} />
			<ProseSection title={t.navidad.title} paragraphs={t.navidad.paragraphs}>
				<p><Link href={localizedPath("/cofradia/grupo-joven", locale)}>{t.navidad.link}</Link></p>
			</ProseSection>
			<ProseSection title={t.datos.title}>
				<Pending locale={locale} missing={t.datos.missing} />
			</ProseSection>
		</ContentPage>
	);
}
