import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import Pending from "@/components/page/Pending";
import Callout from "@/components/page/Callout";
import Figure from "@/components/page/Figure";
import { getTranslations, type Locale } from "@/lib/i18n";

export default function Publicaciones({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.lxxv.publicaciones;
	return (
		<ContentPage
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/lxxv-aniversario/publicaciones"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
			heroImage="illanesTrabajando1930"
			image="illanesTrabajando1930"
		>
			<Callout variant="note">{translations.lxxv.common.programNote}</Callout>

			<ProseSection id="libro" title={t.book.title} paragraphs={t.book.paragraphs}>
				<ul className="list-disc space-y-1 pl-6">
					{t.book.contents.map((item, i) => <li key={i}>{item}</li>)}
				</ul>
				<Pending locale={locale} missing={t.book.pendingMissing} />
			</ProseSection>

			<ProseSection id="documental" title={t.doc.title} paragraphs={t.doc.paragraphs}>
				<Pending locale={locale} missing={t.doc.pendingMissing} />
			</ProseSection>

			<Figure image="retratoBelluga1762" locale={locale} />
		</ContentPage>
	);
}
