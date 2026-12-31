import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const donationSources = new URL("../src/lib/donations/", import.meta.url).href;
registerHooks({
	resolve(specifier, context, nextResolve) {
		if (context.parentURL?.startsWith(donationSources) && /^\.\/\w+$/.test(specifier)) {
			return nextResolve(`${specifier}.ts`, context);
		}
		return nextResolve(specifier, context);
	},
});

const directory = await mkdtemp(join(tmpdir(), "cofradia-conciliacion-"));
process.env.DONATIONS_DATABASE_URL = `file:${join(directory, "ledger.sqlite")}`;
process.env.DONATIONS_DATA_KEY = randomBytes(32).toString("hex");
process.env.DONATIONS_STRIPE_MODE = "test";
delete process.env.VERCEL;

const { prepareDonor, listAnnualDonations } = await import("../src/lib/donations/store.ts");
const { reconcileDonationEvent } = await import("../src/lib/donations/reconcile.ts");
const paidAt = Date.parse("2026-03-08T10:00:00Z") / 1000;

async function* pages(values) {
	yield* values;
}

test("reconcilia facturas de alta y renovación, excluye impagos y aplica devoluciones al donante", async () => {
	try {
		const donor = { name: "Donante de prueba", taxId: "99999999R", email: "donante@example.invalid" };
		const donorRef = await prepareDonor(randomUUID(), donor);
		const stripePayments = new Map([
			["miembro", { month: true, amount: 1350 }],
			["renovacion", { month: true, amount: 1350 }],
			["anual", { month: false, amount: 18500 }],
			["impago", { month: true, amount: 500 }],
		]);
		const refunds = new Map();
		const charge = (key) => ({ id: `ch_${key}`, paid: true, captured: true, currency: "eur", created: paidAt, amount_captured: stripePayments.get(key).amount });
		const stripe = {
			invoices: { retrieve: async (id) => {
				const key = id.slice(3);
				const data = stripePayments.get(key);
				return {
					id, status: key === "impago" ? "open" : "paid", currency: "eur", amount_paid: data.amount,
					status_transitions: { paid_at: paidAt },
					parent: { subscription_details: { metadata: {
						cofradia_flow: "donativos_v1", donation_purpose: "general",
						donation_frequency: data.month ? "month" : "year", donor_ref: donorRef,
					} } },
				};
			} },
			invoicePayments: { list: ({ invoice }) => {
				const key = invoice.slice(3);
				return pages([{ amount_paid: stripePayments.get(key).amount, payment: { payment_intent: `pi_${key}` } }]);
			} },
			paymentIntents: { retrieve: async (id) => ({ status: "succeeded", latest_charge: charge(id.slice(3)) }) },
			refunds: { list: ({ charge: id }) => pages(refunds.get(id) ?? []) },
		};
		const event = (type, id) => ({ type, data: { object: { id } } });
		for (const reference of ["in_miembro", "in_renovacion", "in_anual", "in_miembro"]) {
			await reconcileDonationEvent(stripe, event("invoice.paid", reference));
		}
		await reconcileDonationEvent(stripe, event("invoice.payment_failed", "in_impago"));
		refunds.set("ch_anual", [{ status: "succeeded", amount: 2500 }, { status: "pending", amount: 500 }]);
		await reconcileDonationEvent(stripe, event("charge.refunded", "ch_anual"));
		await reconcileDonationEvent(stripe, event("charge.refunded", "ch_anual"));
		const annual = await listAnnualDonations(2026);
		assert.equal(annual.unidentifiedCount, 0);
		assert.equal(annual.recipients.length, 1);
		assert.equal(annual.recipients[0].donations.length, 3);
		assert.equal(annual.recipients[0].total, 18700);
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
});
