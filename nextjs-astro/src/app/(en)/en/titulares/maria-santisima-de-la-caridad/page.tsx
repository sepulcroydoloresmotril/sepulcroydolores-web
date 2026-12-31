import type { Metadata } from "next";
import MariaSantisimaDeLaCaridad, { metadata } from "@/views/titulares/maria-santisima-de-la-caridad";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <MariaSantisimaDeLaCaridad locale="en" />;
}
