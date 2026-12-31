import LegalDocument from "@/components/page/LegalDocument";
import { getTranslations, type Locale } from "@/lib/i18n";

export type LegalKind = "avisoLegal" | "cookies" | "privacidad";
export const legalPaths: Record<LegalKind, string> = { avisoLegal: "/aviso-legal", cookies: "/cookies", privacidad: "/privacidad" };

export function legalProps(kind: LegalKind, locale: Locale) {
	return { doc: getTranslations(locale).legal[kind], path: legalPaths[kind], locale };
}

export default function LegalPage({ kind, locale }: { kind: LegalKind; locale: Locale }) {
	return <LegalDocument {...legalProps(kind, locale)} />;
}
