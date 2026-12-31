import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import PatrimonioPage, { patrimonioMeta } from "@/views/patrimonio/index";

export function generateMetadata(): Metadata {
	return contentPageMetadata(patrimonioMeta("en"));
}

export default function Page() {
	return <PatrimonioPage locale="en" />;
}
