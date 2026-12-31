import { reconcileDonationEvent } from "@/lib/donations/reconcile";
import { isDonationStoreConfigured } from "@/lib/donations/store";
import { getStripe, isDonationLiveMode } from "@/lib/donations/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
	const signingSecret = process.env.STRIPE_DONATIONS_WEBHOOK_SECRET;
	const signature = request.headers.get("stripe-signature");
	if (!signature) return new Response(null, { status: 400 });
	if (!signingSecret?.startsWith("whsec_") || !isDonationStoreConfigured()) return new Response(null, { status: 503 });
	if (Number(request.headers.get("content-length")) > 1_000_000) return new Response(null, { status: 413 });

	let stripe;
	try {
		stripe = getStripe();
	} catch {
		return new Response(null, { status: 503 });
	}
	const payload = await request.text();
	if (payload.length > 1_000_000) return new Response(null, { status: 413 });
	let event;
	try {
		event = stripe.webhooks.constructEvent(payload, signature, signingSecret);
	} catch {
		return new Response(null, { status: 400 });
	}
	if (event.livemode !== isDonationLiveMode()) return new Response(null, { status: 400 });

	try {
		await reconcileDonationEvent(stripe, event);
		return Response.json({ received: true });
	} catch {
		console.error("No se pudo conciliar un evento de Stripe", { id: event.id, type: event.type });
		return new Response(null, { status: 500 });
	}
}
