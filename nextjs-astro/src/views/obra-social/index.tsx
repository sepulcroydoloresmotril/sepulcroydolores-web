import Link from "next/link";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import CardGrid from "@/components/page/CardGrid";
import CtaButtons from "@/components/page/CtaButtons";
import { getTranslations, localizedPath, type Locale } from "@/lib/i18n";
import { isLxxvVisible } from "@/lib/lxxv";
import { isHiddenPath } from "@/lib/hiddenPages";

export default function ObraSocialIndex({ locale }: { locale: Locale }) {
	const translations = getTranslations(locale);
	const t = translations.obraSocial;
	const lxxv = isLxxvVisible();
	const page = lxxv ? t.index.lxxv : t.index.generic;
	const labels = translations.nav.labels;
	const items = [
		{ title: labels.becas, summary: t.index.cards.becas, href: "/obra-social/becas-ave-maria", lxxv: true },
		{ title: labels.jesusAbandonado, summary: t.index.cards.jesusAbandonado, href: "/obra-social/jesus-abandonado", lxxv: true },
		{ title: labels.campanas, summary: page.cardCampanas, href: "/obra-social/campanas", lxxv: true },
		{ title: labels.colabora, summary: t.index.cards.colabora, href: "/obra-social/colabora" },
		{ title: labels.memoria, summary: page.cardMemoria, href: "/obra-social/memoria" },
	].filter((item) => !isHiddenPath(item.href));

	return (
		<ContentPage
			title={page.title}
			metaTitle={page.meta.title}
			description={page.meta.description}
			keywords={page.meta.keywords}
			path="/obra-social"
			locale={locale}
			eyebrow={page.eyebrow}
			lead={page.lead}
		>
			{page.sections.map((section, i) => <ProseSection key={i} title={section.title} paragraphs={section.paragraphs} />)}
			{lxxv && (
				<p>
					<Link href={localizedPath("/cofradia/historia/cardenal-belluga", locale)}>{t.common.bellugaLink}</Link>
				</p>
			)}
			<ProseSection title={page.caridadTitle} paragraphs={page.caridadParagraphs} />
			<section className="space-y-6">
				<h2 className="font-garamond font-semibold text-brand-black dark:text-brand-pearl !normal-case !text-3xl !leading-tight">{page.cardsTitle}</h2>
				<CardGrid items={items} locale={locale} />
			</section>
			<CtaButtons locale={locale} show={["collaborate", "contact"]} />
		</ContentPage>
	);
}
