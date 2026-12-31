import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import AjuarPage, { ajuarMeta } from "@/views/patrimonio/ajuar-y-enseres";

export function generateMetadata(): Metadata {
	return contentPageMetadata(ajuarMeta("es"));
}

export default function Page() {
	return <AjuarPage locale="es" />;
}
