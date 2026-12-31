import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import PasoVirgenPage, { pasoVirgenMeta } from "@/views/patrimonio/paso-virgen-de-los-dolores";

export function generateMetadata(): Metadata {
	return contentPageMetadata(pasoVirgenMeta("en"));
}

export default function Page() {
	return <PasoVirgenPage locale="en" />;
}
