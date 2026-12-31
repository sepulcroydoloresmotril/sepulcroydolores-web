import type { Metadata } from "next";
import { contentPageMetadata } from "@/components/page/ContentPage";
import LiterarioPage, { literarioMeta } from "@/views/patrimonio/literario";

export function generateMetadata(): Metadata {
	return contentPageMetadata(literarioMeta("en"));
}

export default function Page() {
	return <LiterarioPage locale="en" />;
}
