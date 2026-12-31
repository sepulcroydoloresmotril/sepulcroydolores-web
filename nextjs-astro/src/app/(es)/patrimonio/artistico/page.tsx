import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import ArtisticoPage, { artisticoMeta } from "@/views/patrimonio/artistico";

export function generateMetadata(): Metadata {
	return contentPageMetadata(artisticoMeta("es"));
}

export default function Page() {
	return <ArtisticoPage locale="es" />;
}
