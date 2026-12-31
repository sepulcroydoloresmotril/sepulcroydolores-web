import { Fragment } from "react";
import ContentPage from "@/components/page/ContentPage";
import ProseSection from "@/components/page/ProseSection";
import FactList from "@/components/page/FactList";
import Pending from "@/components/page/Pending";
import { getTranslations, type Locale } from "@/lib/i18n";

export const literarioPath = "/patrimonio/literario";

export function literarioMeta(locale: Locale) {
	const page = getTranslations(locale).patrimonio.literario;
	return { title: page.title, metaTitle: page.meta.title, description: page.meta.description, keywords: page.meta.keywords, path: literarioPath, locale };
}

export default function LiterarioPage({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).patrimonio.literario;
	const poem = page.poem;
	return (
		<ContentPage {...literarioMeta(locale)} eyebrow={page.eyebrow} lead={page.lead}>
			<ProseSection title={page.poemTitle}>
				<FactList
					locale={locale}
					items={[
						{ term: page.poemLabels.title, value: poem.title || undefined },
						{ term: page.poemLabels.author, value: poem.author || undefined },
						{ term: page.poemLabels.date, value: poem.date || undefined },
					]}
				/>
				<h3 className="font-garamond text-2xl font-semibold text-brand-black dark:text-brand-pearl !normal-case">{page.poemLabels.text}</h3>
				{poem.stanzas.length > 0 ? (
					<div className="space-y-6 font-garamond text-xl italic leading-8">
						{poem.stanzas.map((stanza, n) => (
							<p key={n}>
								{stanza.map((line, i) => (
									<Fragment key={i}>
										{line}
										{i < stanza.length - 1 && <br />}
									</Fragment>
								))}
							</p>
						))}
						<p className="not-italic text-lg text-brand-black/70 dark:text-brand-pearl/70">— {poem.author}</p>
					</div>
				) : (
					<Pending locale={locale} missing={page.poemMissing} />
				)}
				{poem.authorBio && (
					<>
						<h3 className="font-garamond text-2xl font-semibold text-brand-black dark:text-brand-pearl !normal-case">{page.poemLabels.aboutAuthor}</h3>
						<p className="font-lato text-base leading-8 text-brand-black/80 dark:text-brand-pearl/80">{poem.authorBio}</p>
					</>
				)}
			</ProseSection>
			<ProseSection title={page.textsTitle} paragraphs={[page.textsIntro]}>
				{page.texts.length > 0 ? (
					<ul className="space-y-3">
						{page.texts.map((x, n) => (
							<li key={n}>
								{x.url ? <a href={x.url} target="_blank" rel="noopener">{x.title}</a> : <span>{x.title}</span>}
								<span className="text-brand-black/70 dark:text-brand-pearl/60"> · {x.author} · {x.year}</span>
							</li>
						))}
					</ul>
				) : (
					<Pending locale={locale} missing={page.textsEmptyMissing} />
				)}
			</ProseSection>
		</ContentPage>
	);
}
