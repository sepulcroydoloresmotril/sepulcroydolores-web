import type { Metadata } from "next";
import Cultos, { metadata } from "@/views/cultos/index";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <Cultos locale="en" />;
}
