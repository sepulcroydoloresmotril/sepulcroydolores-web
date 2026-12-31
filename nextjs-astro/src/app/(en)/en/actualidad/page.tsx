import ActualidadIndex, { actualidadMetadata } from "@/views/actualidad";

export const dynamic = "force-dynamic";

export function generateMetadata() {
	return actualidadMetadata("en");
}

export default function Page() {
	return <ActualidadIndex locale="en" />;
}
