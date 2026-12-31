import type { Metadata } from "next";
import CardenalBelluga, { bellugaMetadata } from "@/views/cofradia/historia/cardenal-belluga";

export function generateMetadata(): Metadata {
	return bellugaMetadata("en");
}

export default function Page() {
	return <CardenalBelluga locale="en" />;
}
