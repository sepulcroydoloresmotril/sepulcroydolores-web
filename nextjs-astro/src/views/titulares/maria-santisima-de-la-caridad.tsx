import TitularPage, { titularPageMetadata } from "@/components/page/TitularPage";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/titulares/maria-santisima-de-la-caridad";
const heroImage = "caridadRostro" as const;

export function metadata(locale: Locale) {
	return titularPageMetadata({ page: getTranslations(locale).titulares.caridad, path, locale, heroImage });
}

export default function MariaSantisimaDeLaCaridad({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).titulares.caridad;
	return <TitularPage page={page} path={path} locale={locale} heroImage={heroImage} />;
}
