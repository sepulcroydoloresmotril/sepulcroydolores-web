import Agenda, { agendaMetadata } from "@/views/actualidad/agenda";

export const dynamic = "force-dynamic";

export function generateMetadata() {
	return agendaMetadata("es");
}

export default async function Page({ searchParams }: { searchParams: Promise<{ categoria?: string | string[] }> }) {
	return <Agenda locale="es" searchParams={await searchParams} />;
}
