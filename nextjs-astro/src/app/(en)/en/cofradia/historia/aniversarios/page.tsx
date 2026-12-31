import type { Metadata } from "next";
import Aniversarios, { aniversariosMetadata } from "@/views/cofradia/historia/aniversarios";

export function generateMetadata(): Metadata {
	return aniversariosMetadata("en");
}

export default function Page() {
	return <Aniversarios locale="en" />;
}
