import type { Metadata } from "next";
import TitularesIndex, { metadata } from "@/views/titulares/index";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <TitularesIndex locale="en" />;
}
