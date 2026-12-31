import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import PasoVirgenPage, { pasoVirgenMeta } from "@/views/patrimonio/paso-virgen-de-los-dolores";

export function generateMetadata(): Metadata {
	return contentPageMetadata(pasoVirgenMeta("es"));
}

export default function Page() {
	return <PasoVirgenPage locale="es" />;
}
