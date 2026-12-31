import type { Metadata } from "next";
import SantisimoSacramento, { metadata } from "@/views/titulares/santisimo-sacramento";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <SantisimoSacramento locale="en" />;
}
