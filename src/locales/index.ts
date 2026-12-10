import type { Locale } from "../lib/i18n";
import spanishSharedTranslations from "./es/shared";
import spanishHomeTranslations from "./es/home";
import spanishLinksTranslations from "./es/links";
import spanishConferencesTranslations from "./es/conferences";
import spanishActualidadTranslations from "./es/actualidad";
import spanishHistoriaTranslations from "./es/historia";
import spanishCofradiaTranslations from "./es/cofradia";
import spanishTitularesTranslations from "./es/titulares";
import spanishCultosTranslations from "./es/cultos";
import spanishSantoEntierroTranslations from "./es/santoEntierro";
import spanishPatrimonioTranslations from "./es/patrimonio";
import spanishObraSocialTranslations from "./es/obraSocial";
import spanishLxxvTranslations from "./es/lxxv";
import spanishContactoTranslations from "./es/contacto";
import spanishLegalTranslations from "./es/legal";
import englishSharedTranslations from "./en/shared";
import englishHomeTranslations from "./en/home";
import englishLinksTranslations from "./en/links";
import englishConferencesTranslations from "./en/conferences";
import englishActualidadTranslations from "./en/actualidad";
import englishHistoriaTranslations from "./en/historia";
import englishCofradiaTranslations from "./en/cofradia";
import englishTitularesTranslations from "./en/titulares";
import englishCultosTranslations from "./en/cultos";
import englishSantoEntierroTranslations from "./en/santoEntierro";
import englishPatrimonioTranslations from "./en/patrimonio";
import englishObraSocialTranslations from "./en/obraSocial";
import englishLxxvTranslations from "./en/lxxv";
import englishContactoTranslations from "./en/contacto";
import englishLegalTranslations from "./en/legal";

const spanishTranslations = {
	...spanishSharedTranslations,
	home: spanishHomeTranslations,
	links: spanishLinksTranslations,
	conferences: spanishConferencesTranslations,
	actualidad: spanishActualidadTranslations,
	historia: spanishHistoriaTranslations,
	cofradia: spanishCofradiaTranslations,
	titulares: spanishTitularesTranslations,
	cultos: spanishCultosTranslations,
	santoEntierro: spanishSantoEntierroTranslations,
	patrimonio: spanishPatrimonioTranslations,
	obraSocial: spanishObraSocialTranslations,
	lxxv: spanishLxxvTranslations,
	contacto: spanishContactoTranslations,
	legal: spanishLegalTranslations,
};

const englishTranslations = {
	...englishSharedTranslations,
	home: englishHomeTranslations,
	links: englishLinksTranslations,
	conferences: englishConferencesTranslations,
	actualidad: englishActualidadTranslations,
	historia: englishHistoriaTranslations,
	cofradia: englishCofradiaTranslations,
	titulares: englishTitularesTranslations,
	cultos: englishCultosTranslations,
	santoEntierro: englishSantoEntierroTranslations,
	patrimonio: englishPatrimonioTranslations,
	obraSocial: englishObraSocialTranslations,
	lxxv: englishLxxvTranslations,
	contacto: englishContactoTranslations,
	legal: englishLegalTranslations,
};

export const translations = {
	es: spanishTranslations,
	en: englishTranslations,
} satisfies Record<Locale, typeof spanishTranslations>;

export type Translations = typeof spanishTranslations;

export function getTranslations(locale: Locale): Translations {
	return translations[locale];
}
