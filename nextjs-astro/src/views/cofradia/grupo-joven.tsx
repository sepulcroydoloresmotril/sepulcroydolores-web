import Link from "next/link";
import ContentPage, { contentPageMetadata } from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";

export function pageMetadata(locale: Locale) {
	const t = getTranslations(locale).cofradia.grupoJoven;
	return contentPageMetadata({ title: t.title, metaTitle: t.meta.title, description: t.meta.description, keywords: t.meta.keywords, path: "/cofradia/grupo-joven", locale });
}

export default function GrupoJoven({ locale }: { locale: Locale }) {
	const t = getTranslations(locale).cofradia.grupoJoven;
	const lxxv = isLxxvVisible();
	return (
		<ContentPage heroImage="horaSantaVelas"
			title={t.title}
			metaTitle={t.meta.title}
			description={t.meta.description}
			keywords={t.meta.keywords}
			path="/cofradia/grupo-joven"
			locale={locale}
			eyebrow={t.eyebrow}
			lead={t.lead}
		>
			<ProseSection id="quienes-son" title={t.who.title} paragraphs={t.who.paragraphs} />

			<ProseSection id="maria-santisima-de-la-caridad" title={t.caridad.title} paragraphs={[t.caridad.text]}>
				<p><Link href={localizeHref("/titulares/maria-santisima-de-la-caridad", locale)}>{t.caridad.link}</Link></p>
			</ProseSection>

			<ProseSection id="hora-santa-joven" title={t.horaSanta.title} paragraphs={[t.horaSanta.text]}>
				<p><Link href={localizeHref("/cultos/tercer-domingo#hora-santa-joven", locale)}>{t.horaSanta.link}</Link></p>
			</ProseSection>

			<ProseSection id="viernes-santo" title={t.viernes.title} paragraphs={t.viernes.paragraphs} />

			{lxxv && <ProseSection id="navidad" title={t.navidad.title} paragraphs={t.navidad.paragraphs} />}

			<ProseSection id="unirse" title={t.join.title} paragraphs={t.join.paragraphs}>
				<p>
					<Link href={localizeHref("/contacto", locale)}>{t.join.contactLink}</Link>
					{" · "}
					<Link href={localizeHref("/cofradia/hazte-hermano", locale)}>{t.join.memberLink}</Link>
				</p>
			</ProseSection>
		</ContentPage>
	);
}
