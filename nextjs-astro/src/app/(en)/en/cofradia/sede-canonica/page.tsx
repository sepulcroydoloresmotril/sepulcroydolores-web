import type { Metadata } from "next";
import View, { pageMetadata } from "@/views/cofradia/sede-canonica";

export function generateMetadata(): Metadata {
	return pageMetadata("en");
}

export default function Page() {
	return <View locale="en" />;
}
