import {
	donationFlow,
	maxDonationAmount,
	minDonationAmount,
	type DonationFrequency,
	type DonationPurpose,
} from "@/lib/donations/catalog";
import { getStripe } from "@/lib/donations/stripe";
import Stripe from "stripe";

function json(body: unknown, status = 200): Response {
	return Response.json(body, {
		status,
		headers: { "Cache-Control": "no-store, max-age=0" },
	});
}

export async function GET(request: Request): Promise<Response> {
	let sessionId: string;
	try {
		const url = new URL(request.url);
		const sessionIds = url.searchParams.getAll("session_id");
		if (sessionIds.length !== 1 || !/^cs_test_[A-Za-z0-9]+$/.test(sessionIds[0])) {
			return json({ code: "invalid_session" }, 400);
		}
		sessionId = sessionIds[0];
	} catch {
		return json({ code: "invalid_session" }, 400);
	}

	let stripe: Stripe;
	try {
		stripe = getStripe();
	} catch {
		return json({ code: "status_unavailable" }, 503);
	}

	let session: Stripe.Checkout.Session;
	try {
		session = await stripe.checkout.sessions.retrieve(sessionId);
	} catch {
		return json({ code: "status_unavailable" }, 503);
	}

	const metadata = session.metadata;
	const purpose = metadata?.donation_purpose;
	const frequency = metadata?.donation_frequency;
	const expectedMode = frequency === "once" ? "payment" : "subscription";
	if (
		metadata?.cofradia_flow !== donationFlow ||
		(purpose !== "manto" && purpose !== "general") ||
		(frequency !== "once" && frequency !== "month" && frequency !== "year") ||
		session.mode !== expectedMode ||
		session.currency !== "eur"
	) {
		return json({ code: "session_not_found" }, 404);
	}

	const status = session.status === "expired"
		? "expired"
		: session.payment_status === "paid"
			? "paid"
			: "pending";
	const amount = Number.isSafeInteger(session.amount_total) &&
		typeof session.amount_total === "number" &&
		session.amount_total >= minDonationAmount &&
		session.amount_total <= maxDonationAmount
		? session.amount_total
		: null;

	return json({
		status,
		purpose: purpose as DonationPurpose,
		frequency: frequency as DonationFrequency,
		amount,
	});
}
