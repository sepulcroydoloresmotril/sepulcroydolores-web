import type { Metadata } from "next";
import Dolores15Septiembre, { metadata } from "@/views/cultos/dolores-15-septiembre";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <Dolores15Septiembre locale="en" />;
}
