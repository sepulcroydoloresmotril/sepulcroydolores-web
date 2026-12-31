import type { Metadata } from "next";
import StabatMater, { metadata } from "@/views/cultos/stabat-mater";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <StabatMater locale="en" />;
}
