import { getMainMenu } from "@/data/navigation";
import { getTranslations, type Locale } from "@/lib/i18n";
import HeaderClient from "./HeaderClient";

interface Props {
	spacetop?: boolean;
	locale: Locale;
	/** Ruta pedida (Astro.originPathname); si se omite se usa la ruta del navegador (usePathname). */
	path?: string;
}

/**
 * Servidor: resuelve menú (LXXV y páginas ocultas filtrados) y textos; HeaderClient pinta el marcado
 * con la ruta actual (aria-current, selector de idioma) y porta el script de Header.astro.
 */
export default function Header({ spacetop = false, locale, path }: Props) {
	const translations = getTranslations(locale);
	const menu = getMainMenu(locale);
	const text = {
		homeAria: translations.header.homeAria,
		brandFull: translations.brand.full,
		mainNav: translations.header.mainNav,
		showSubmenu: translations.header.showSubmenu,
		language: translations.header.language,
		openMenu: translations.header.openMenu,
		closeMenu: translations.header.closeMenu,
		themeDark: translations.header.theme.dark,
		themeLight: translations.header.theme.light,
		join: translations.nav.cta.join,
	};
	return <HeaderClient locale={locale} menu={menu} text={text} spacetop={spacetop} path={path} />;
}
