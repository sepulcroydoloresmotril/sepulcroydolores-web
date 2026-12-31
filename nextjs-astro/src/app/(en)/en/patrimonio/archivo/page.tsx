import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import ArchivoPage, { archivoMeta } from "@/views/patrimonio/archivo";

export function generateMetadata(): Metadata {
	return contentPageMetadata(archivoMeta("en"));
}

export default function Page() {
	return <ArchivoPage locale="en" />;
}
