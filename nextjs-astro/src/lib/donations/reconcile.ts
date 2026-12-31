import type Stripe from "stripe";
import { donationFlow } from "./catalog";
import {
	isKnownDonationCharge, madridDonationDate, recordDonation, recordDonationRefund,
} from "./store";

function reference(value: { id: string } | string | null | undefined): string | undefined {
	return typeof value === "string" ? value : value?.id;
}

function donationMetadata(value: Stripe.Metadata | null | undefined) {
	if (value?.cofradia_flow !== donationFlow) return;
	const { donation_purpose: purpose, donation_frequency: frequency, donor_ref: donorRef } = value;
	if (purpose !== "manto" && purpose !== "general") return;
	if (frequency !== "once" && frequency !== "month" && frequency !== "year") return;
	if (purpose === "manto" && frequency !== "once") return;
	return { purpose, frequency, donorRef } as const;
}

async function succeededRefunds(stripe: Stripe, charge: string): Promise<number> {
	let refunded = 0;
	for await (const refund of stripe.refunds.list({ charge, limit: 100 })) {
		if (refund.status === "succeeded") refunded += refund.amount;
	}
	return refunded;
}

async function capturedCharge(stripe: Stripe, intentId: string): Promise<Stripe.Charge | undefined> {
	const intent = await stripe.paymentIntents.retrieve(intentId, { expand: ["latest_charge"] });
	const charge = intent.latest_charge;
	if (intent.status !== "succeeded" || !charge || typeof charge === "string"
		|| !charge.paid || !charge.captured || charge.currency !== "eur") return;
	return charge;
}

async function reconcileCheckout(stripe: Stripe, sessionId: string): Promise<void> {
	const session = await stripe.checkout.sessions.retrieve(sessionId);
	const metadata = donationMetadata(session.metadata);
	const intentId = reference(session.payment_intent);
	if (!metadata || metadata.frequency !== "once" || !intentId || session.mode !== "payment"
		|| session.payment_status !== "paid" || session.currency !== "eur") return;
	const charge = await capturedCharge(stripe, intentId);
	if (!charge || charge.amount_captured <= 0) throw new Error("donation_payment_not_ready");
	await recordDonation({
		...metadata,
		reference: intentId,
		date: madridDonationDate(charge.created),
		amount: charge.amount_captured,
		charges: [{ id: charge.id, refunded: await succeededRefunds(stripe, charge.id) }],
	});
}

async function reconcileInvoice(stripe: Stripe, invoiceId: string): Promise<void> {
	const invoice = await stripe.invoices.retrieve(invoiceId);
	const metadata = donationMetadata(invoice.parent?.subscription_details?.metadata);
	const paidAt = invoice.status_transitions.paid_at;
	if (!metadata || metadata.frequency === "once" || invoice.status !== "paid"
		|| invoice.currency !== "eur" || !paidAt || invoice.amount_paid <= 0) return;
	const charges = new Map<string, { id: string; refunded: number }>();
	let amount = 0;
	for await (const item of stripe.invoicePayments.list({ invoice: invoiceId, status: "paid", limit: 100 })) {
		const intentId = reference(item.payment.payment_intent);
		const chargeId = reference(item.payment.charge);
		const charge = intentId ? await capturedCharge(stripe, intentId) : chargeId ? await stripe.charges.retrieve(chargeId) : undefined;
		if (!charge || !charge.paid || !charge.captured || charge.currency !== "eur" || !item.amount_paid) continue;
		amount += item.amount_paid;
		if (!charges.has(charge.id)) charges.set(charge.id, { id: charge.id, refunded: await succeededRefunds(stripe, charge.id) });
	}
	if (amount <= 0) return;
	await recordDonation({
		...metadata,
		reference: invoice.id,
		date: madridDonationDate(paidAt),
		amount,
		charges: [...charges.values()],
	});
}

async function reconcileRefund(stripe: Stripe, chargeId: string): Promise<void> {
	if (!await isKnownDonationCharge(chargeId)) {
		const charge = await stripe.charges.retrieve(chargeId);
		const intentId = reference(charge.payment_intent);
		if (!intentId) return;
		const intent = await stripe.paymentIntents.retrieve(intentId);
		if (!donationMetadata(intent.metadata)) {
			let found = false;
			for await (const payment of stripe.invoicePayments.list({
				payment: { type: "payment_intent", payment_intent: intentId }, status: "paid", limit: 100,
			})) {
				const invoiceId = reference(payment.invoice);
				if (!invoiceId) continue;
				const invoice = await stripe.invoices.retrieve(invoiceId);
				if (donationMetadata(invoice.parent?.subscription_details?.metadata)) {
					found = true;
					break;
				}
			}
			if (!found) return;
		}
	}
	await recordDonationRefund(chargeId, await succeededRefunds(stripe, chargeId));
}

export async function reconcileDonationEvent(stripe: Stripe, event: Stripe.Event): Promise<void> {
	switch (event.type) {
		case "checkout.session.completed":
		case "checkout.session.async_payment_succeeded":
			if (event.data.object.metadata?.cofradia_flow === donationFlow && event.data.object.mode === "payment") {
				await reconcileCheckout(stripe, event.data.object.id);
			}
			break;
		case "invoice.paid":
			await reconcileInvoice(stripe, event.data.object.id);
			break;
		case "refund.created":
		case "refund.updated": {
			const chargeId = reference(event.data.object.charge);
			if (chargeId) await reconcileRefund(stripe, chargeId);
			break;
		}
		case "charge.refunded":
			await reconcileRefund(stripe, event.data.object.id);
			break;
		// Failed or canceled Billing objects never add a donation. Stripe owns retry mail and portal state.
		case "checkout.session.async_payment_failed":
		case "invoice.payment_failed":
		case "customer.subscription.updated":
		case "customer.subscription.deleted":
			break;
	}
}
