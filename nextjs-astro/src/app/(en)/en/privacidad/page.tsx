import type { Metadata } from "next";
import { legalDocumentMetadata } from "@/components/page/LegalDocument";
import LegalPage, { legalProps } from "@/views/legal/legal";

export function generateMetadata(): Metadata {
	return legalDocumentMetadata(legalProps("privacidad", "en"));
}

export default function Page() {
	return <LegalPage kind="privacidad" locale="en" />;
}
