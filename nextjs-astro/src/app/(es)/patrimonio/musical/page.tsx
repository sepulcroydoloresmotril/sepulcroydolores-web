import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import MusicalPage, { musicalMeta } from "@/views/patrimonio/musical";

export function generateMetadata(): Metadata {
	return contentPageMetadata(musicalMeta("es"));
}

export default function Page() {
	return <MusicalPage locale="es" />;
}
