import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const directory = await mkdtemp(join(tmpdir(), "cofradia-donativos-"));
process.env.DONATIONS_DATABASE_URL = `file:${join(directory, "ledger.sqlite")}`;
process.env.DONATIONS_DATA_KEY = randomBytes(32).toString("hex");
process.env.DONATIONS_EMAIL_MODE = "preview";
process.env.DONATIONS_STRIPE_MODE = "test";
delete process.env.VERCEL;

const store = await import("../src/lib/donations/store.ts");
const { PDFDocument } = createRequire(import.meta.url)("pdf-lib");
const donor = { name: "Donante de prueba", taxId: "99999999R", email: "donante@example.invalid" };

test("agrega por ejercicio y donante, deduplica cobros y aplica una devolución anterior al webhook de pago", async () => {
	try {
		assert.equal(await store.getCampaignOpen(), true);
		await store.setCampaignOpen(false);
		assert.equal(await store.getCampaignOpen(), false);
		await store.setCampaignOpen(true);

		const ref = await store.prepareDonor(randomUUID(), donor);
		const secondRef = await store.prepareDonor(randomUUID(), donor);
		const first = {
			reference: "pi_test_first", purpose: "manto", frequency: "once", date: "2026-02-02", amount: 2500,
			donorRef: ref, charges: [{ id: "ch_test_first", refunded: 0 }],
		};
		await store.recordDonationRefund("ch_test_first", 500);
		await Promise.all([store.recordDonation(first), store.recordDonation(first)]);
		await store.recordDonation({
			reference: "in_test_second", purpose: "general", frequency: "month", date: "2026-12-31", amount: 500,
			donorRef: secondRef, charges: [{ id: "ch_test_second", refunded: 0 }],
		});
		await store.recordDonation({
			reference: "pi_test_unknown", purpose: "general", frequency: "once", date: "2026-09-10", amount: 1000, charges: [],
		});
		const localDate = store.madridDonationDate(Date.parse("2026-12-31T23:10:00Z") / 1000);
		assert.equal(localDate, "2027-01-01");
		await store.recordDonation({ ...first, reference: "pi_test_next", date: localDate, charges: [] });
		const annual = await store.listAnnualDonations(2026);
		assert.equal(annual.unidentifiedCount, 1);
		assert.equal(annual.recipients.length, 1);
		const [recipient] = annual.recipients;
		assert.equal(recipient.donations.length, 2);
		assert.equal(recipient.total, 2500);
		assert.equal(recipient.donations[0].refunded, 500);
		assert.equal((await store.listAnnualDonations(2027)).recipients[0].total, 2500);

		await store.linkDonationDonor({ reference: "pi_test_unknown", donor });
		await assert.rejects(() => store.linkDonationDonor({ reference: "pi_test_unknown", donor }), /unknown_donation/);
		await store.addManualDonation({ reference: "bizum-demo", date: "2026-11-30", purpose: "general", amount: 500, donor });
		await store.addManualDonation({ reference: "bizum-demo", date: "2026-11-30", purpose: "general", amount: 500, donor });
		await assert.rejects(() => store.addManualDonation({
			reference: "bizum-demo", date: "2026-11-30", purpose: "general", amount: 501, donor,
		}), /duplicate_donation/);
		assert.equal((await store.listAnnualDonations(2026)).recipients[0].total, 4000);
		assert.equal((await store.listAnnualDonations(2026)).unidentifiedCount, 0);

		const pdf = await PDFDocument.create();
		pdf.addPage();
		const input = { year: 2026, recipientId: recipient.id, expectedVersion: recipient.version, pdf: await pdf.save() };
		await assert.rejects(() => store.recordCertificateDelivery(input), /certificate_changed/);
		input.expectedVersion = (await store.listAnnualDonations(2026)).recipients[0].version;
		const duplicateAttempt = await Promise.all([store.recordCertificateDelivery(input), store.recordCertificateDelivery(input)]);
		assert.deepEqual(duplicateAttempt.sort(), ["already-sent", "preview"]);
		assert.equal((await store.listAnnualDonations(2026)).recipients[0].deliveryMode, "preview");
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
});
