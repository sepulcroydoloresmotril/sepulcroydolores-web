/**
 * Cuadritos del manto con dueño (GET) y reserva de una selección (POST). Lo usa el visor de /theme-r/manto.
 * Las zonas se escriben como en src/lib/manto/cuadritos.ts.
 */
import type { APIRoute } from "astro";
import { reserve, takenZones } from "../../../lib/manto/registro";

export const prerender = false;

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const GET: APIRoute = async () => json({ taken: await takenZones() });

const STATUS = { closed: 503, empty: 400, taken: 409 } as const;

export const POST: APIRoute = async ({ request }) => {
	// Exigir JSON impide que un formulario de otra web reserve en nombre del visitante.
	if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json({ error: "empty" }, 415);
	const body = await request.json().catch(() => undefined);
	const zones: unknown = body?.zones;
	if (!Array.isArray(zones) || zones.length > 4000) return json({ error: "empty" }, 400);

	const result = await reserve(zones);
	const taken = await takenZones();
	return result.ok
		? json({ ref: result.donation.ref, cells: result.donation.cells, amount: result.donation.amount, taken }, 201)
		: json({ error: result.reason, taken }, STATUS[result.reason]);
};
