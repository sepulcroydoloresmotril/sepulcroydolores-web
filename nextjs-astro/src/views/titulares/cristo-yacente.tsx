import TitularPage, { titularPageMetadata } from "@/components/page/TitularPage";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/titulares/cristo-yacente";
const heroImage = "yacenteEstudio1" as const;

export function metadata(locale: Locale) {
	return titularPageMetadata({ page: getTranslations(locale).titulares.cristoYacente, path, locale, heroImage });
}

export default function CristoYacente({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).titulares.cristoYacente;
	return <TitularPage page={page} path={path} locale={locale} heroImage={heroImage} />;
}
