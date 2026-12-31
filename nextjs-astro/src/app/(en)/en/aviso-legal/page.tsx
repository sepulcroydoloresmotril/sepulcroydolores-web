import type { Metadata } from "next";
import { legalDocumentMetadata } from "@/components/page/LegalDocument";
import LegalPage, { legalProps } from "@/views/legal/legal";

export function generateMetadata(): Metadata {
	return legalDocumentMetadata(legalProps("avisoLegal", "en"));
}

export default function Page() {
	return <LegalPage kind="avisoLegal" locale="en" />;
}
