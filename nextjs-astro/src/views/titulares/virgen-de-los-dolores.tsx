import TitularPage, { titularPageMetadata } from "@/components/page/TitularPage";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/titulares/virgen-de-los-dolores";
const heroImage = "doloresEstudio1" as const;

export function metadata(locale: Locale) {
	return titularPageMetadata({ page: getTranslations(locale).titulares.virgenDolores, path, locale, heroImage });
}

export default function VirgenDeLosDolores({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).titulares.virgenDolores;
	return <TitularPage page={page} path={path} locale={locale} heroImage={heroImage} />;
}
