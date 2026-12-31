import TitularPage, { titularPageMetadata } from "@/components/page/TitularPage";
import { getTranslations, type Locale } from "@/lib/i18n";

const path = "/titulares/santisimo-sacramento";
const heroImage = "custodiaDetalle" as const;

export function metadata(locale: Locale) {
	return titularPageMetadata({ page: getTranslations(locale).titulares.sacramento, path, locale, heroImage });
}

export default function SantisimoSacramento({ locale }: { locale: Locale }) {
	const page = getTranslations(locale).titulares.sacramento;
	return <TitularPage page={page} path={path} locale={locale} heroImage={heroImage} />;
}
