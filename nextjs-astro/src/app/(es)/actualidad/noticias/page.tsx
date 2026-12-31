import Noticias, { noticiasMetadata } from "@/views/actualidad/noticias";

export const dynamic = "force-dynamic";

export function generateMetadata() {
	return noticiasMetadata("es");
}

export default async function Page({ searchParams }: { searchParams: Promise<{ categoria?: string | string[]; page?: string | string[] }> }) {
	return <Noticias locale="es" searchParams={await searchParams} />;
}
