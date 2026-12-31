import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.fines;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/fines", locale });
}

export default function Fines({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.fines;
	return (
		<ContentPage heroImage="horaSantaCustodia"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/fines"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection id="fines" title={t.listTitle} paragraphs={[t.intro]}>
				<ol>
					{t.items.map((item, i) => <li key={i}>{item}</li>)}
				</ol>
				<p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-accent">{t.cite}</p>
			</ProseSection>

			<ProseSection id="cumplimiento" title={t.closing.title} paragraphs={t.closing.paragraphs}>
				<p>
					<Link href={localizeHref("/cultos", locale)}>{t.closing.cultosLink}</Link>
					{" · "}
					<Link href={localizeHref("/obra-social", locale)}>{t.closing.socialLink}</Link>
				</p>
			</ProseSection>
		</ContentPage>
	);
}
