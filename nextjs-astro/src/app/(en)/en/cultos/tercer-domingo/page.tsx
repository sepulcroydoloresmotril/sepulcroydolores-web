import type { Metadata } from "next";
import TercerDomingo, { metadata } from "@/views/cultos/tercer-domingo";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <TercerDomingo locale="en" />;
}
