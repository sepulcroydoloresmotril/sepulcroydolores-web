import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import PasoSepulcroPage, { pasoSepulcroMeta } from "@/views/patrimonio/paso-santo-sepulcro";

export function generateMetadata(): Metadata {
	return contentPageMetadata(pasoSepulcroMeta("es"));
}

export default function Page() {
	return <PasoSepulcroPage locale="es" />;
}
