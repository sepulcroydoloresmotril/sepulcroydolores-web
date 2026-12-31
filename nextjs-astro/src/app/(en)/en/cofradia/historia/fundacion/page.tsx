import type { Metadata } from "next";
import Fundacion, { fundacionMetadata } from "@/views/cofradia/historia/fundacion";

export function generateMetadata(): Metadata {
	return fundacionMetadata("en");
}

export default function Page() {
	return <Fundacion locale="en" />;
}
