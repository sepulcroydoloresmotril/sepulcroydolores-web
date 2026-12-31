import Noticias, { noticiasMetadata } from "@/views/actualidad/noticias";

export const dynamic = "force-dynamic";

export function generateMetadata() {
	return noticiasMetadata("en");
}

export default async function Page({ searchParams }: { searchParams: Promise<{ categoria?: string | string[]; page?: string | string[] }> }) {
	return <Noticias locale="en" searchParams={await searchParams} />;
}
