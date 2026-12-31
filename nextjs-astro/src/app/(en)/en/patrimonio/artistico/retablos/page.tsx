import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import RetablosPage, { retablosMeta } from "@/views/patrimonio/retablos";

export function generateMetadata(): Metadata {
	return contentPageMetadata(retablosMeta("en"));
}

export default function Page() {
	return <RetablosPage locale="en" />;
}
