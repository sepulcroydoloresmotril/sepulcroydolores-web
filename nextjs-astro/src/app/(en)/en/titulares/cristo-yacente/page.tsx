import type { Metadata } from "next";
import CristoYacente, { metadata } from "@/views/titulares/cristo-yacente";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <CristoYacente locale="en" />;
}
