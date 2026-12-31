import type { Metadata } from "next";
import View, { pageMetadata } from "@/views/cofradia/titulos-y-honores";

export function generateMetadata(): Metadata {
	return pageMetadata("en");
}

export default function Page() {
	return <View locale="en" />;
}
