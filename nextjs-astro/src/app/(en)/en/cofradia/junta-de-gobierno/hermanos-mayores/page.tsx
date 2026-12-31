import type { Metadata } from "next";
import View, { pageMetadata } from "@/views/cofradia/hermanos-mayores";

export function generateMetadata(): Metadata {
	return pageMetadata("en");
}

export default function Page() {
	return <View locale="en" />;
}
