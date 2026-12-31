import type { Metadata } from "next";
import VirgenDeLosDolores, { metadata } from "@/views/titulares/virgen-de-los-dolores";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <VirgenDeLosDolores locale="en" />;
}
