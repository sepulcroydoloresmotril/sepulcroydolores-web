import type { Locale } from "../lib/i18n";
import spanishSharedTranslations from "./es/shared";
import spanishHomeTranslations from "./es/home";
import spanishLinksTranslations from "./es/links";
import spanishConferencesTranslations from "./es/conferences";
import englishSharedTranslations from "./en/shared";
import englishHomeTranslations from "./en/home";
import englishLinksTranslations from "./en/links";
import englishConferencesTranslations from "./en/conferences";

const spanishTranslations = {
	...spanishSharedTranslations,
	home: spanishHomeTranslations,
	links: spanishLinksTranslations,
	conferences: spanishConferencesTranslations,
};

const englishTranslations = {
	...englishSharedTranslations,
	home: englishHomeTranslations,
	links: englishLinksTranslations,
	conferences: englishConferencesTranslations,
};

export const translations = {
	es: spanishTranslations,
	en: englishTranslations,
} satisfies Record<Locale, typeof spanishTranslations>;

export type Translations = typeof spanishTranslations;

export function getTranslations(locale: Locale): Translations {
	return translations[locale];
}
