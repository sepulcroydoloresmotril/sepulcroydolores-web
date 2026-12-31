import { createClient, type Client, type Row } from "@libsql/client";
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomUUID } from "node:crypto";
import type { DonationFrequency, DonationPurpose } from "./catalog";

type Donor = { name: string; taxId: string; email: string; address?: string };
type DonationLine = { reference: string; date: string; purpose: DonationPurpose; amount: number; refunded: number };
type DeliveryMode = "preview" | "email";
export type AnnualRecipient = Donor & {
	id: string;
	version: string;
	total: number;
	donations: DonationLine[];
	sentAt: string | null;
	deliveryMode: DeliveryMode | null;
};

const schema = `
CREATE TABLE IF NOT EXISTS donation_storage_mode (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  label TEXT NOT NULL CHECK (label IN ('test', 'live'))
);
CREATE TABLE IF NOT EXISTS donation_campaign (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  open INTEGER NOT NULL CHECK (open IN (0, 1))
);
INSERT OR IGNORE INTO donation_campaign VALUES (1, 1);
CREATE TABLE IF NOT EXISTS donation_donor (
  ref TEXT PRIMARY KEY,
  tax_hash TEXT NOT NULL,
  identity TEXT NOT NULL,
  identity_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS donation_payment (
  reference TEXT PRIMARY KEY,
  purpose TEXT NOT NULL CHECK (purpose IN ('manto','general')),
  frequency TEXT NOT NULL CHECK (frequency IN ('once','month','year')),
  date TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount > 0),
  donor_ref TEXT REFERENCES donation_donor(ref)
);
CREATE INDEX IF NOT EXISTS donation_payment_date ON donation_payment(date);
CREATE TABLE IF NOT EXISTS donation_charge (
  id TEXT PRIMARY KEY,
  reference TEXT REFERENCES donation_payment(reference),
  refunded INTEGER NOT NULL DEFAULT 0 CHECK (refunded >= 0)
);
CREATE INDEX IF NOT EXISTS donation_charge_reference ON donation_charge(reference);
CREATE TABLE IF NOT EXISTS donation_certificate_delivery (
  certificate_key TEXT PRIMARY KEY,
  delivery_mode TEXT NOT NULL,
  state TEXT NOT NULL,
  encrypted_pdf TEXT NOT NULL,
  sent_at TEXT,
  provider_id TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
`;

let connection: Promise<Client> | undefined;

function dataKey(): Buffer {
	const key = process.env.DONATIONS_DATA_KEY;
	if (!key || !/^[a-f0-9]{64}$/i.test(key)) throw new Error("donation_store_unavailable");
	return Buffer.from(key, "hex");
}

export function isDonationStoreConfigured(): boolean {
	const url = process.env.DONATIONS_DATABASE_URL;
	if (!url || !/^[a-f0-9]{64}$/i.test(process.env.DONATIONS_DATA_KEY ?? "")) return false;
	if (url.startsWith("file:")) return !process.env.VERCEL;
	return /^(libsql|https):\/\//.test(url) && Boolean(process.env.DONATIONS_DATABASE_TOKEN);
}

async function database(): Promise<Client> {
	if (!isDonationStoreConfigured()) throw new Error("donation_store_unavailable");
	connection ??= (async () => {
		const client = createClient({
			url: process.env.DONATIONS_DATABASE_URL!,
			authToken: process.env.DONATIONS_DATABASE_TOKEN,
		});
		try {
			await client.executeMultiple(schema);
			const mode = process.env.DONATIONS_STRIPE_MODE === "live" ? "live" : "test";
			await client.execute({ sql: "INSERT OR IGNORE INTO donation_storage_mode VALUES (1, ?)", args: [mode] });
			const databaseMode = await client.execute("SELECT label FROM donation_storage_mode WHERE id = 1");
			if (databaseMode.rows[0]?.label !== mode) throw new Error("donation_store_mode_mismatch");
			return client;
		} catch (error) {
			client.close();
			throw error;
		}
	})().catch((error: unknown) => {
		connection = undefined;
		throw error;
	});
	return connection;
}

function privateHash(namespace: string, value: string): string {
	return createHmac("sha256", dataKey()).update(namespace).update("\0").update(value).digest("hex");
}

function encrypt(value: string | Uint8Array, context: string): string {
	const nonce = randomBytes(12);
	const cipher = createCipheriv("aes-256-gcm", dataKey(), nonce);
	cipher.setAAD(Buffer.from(context));
	const sealed = Buffer.concat([cipher.update(typeof value === "string" ? Buffer.from(value) : value), cipher.final()]);
	return Buffer.concat([nonce, cipher.getAuthTag(), sealed]).toString("base64");
}

function decrypt(value: string, context: string): Buffer {
	const data = Buffer.from(value, "base64");
	const decipher = createDecipheriv("aes-256-gcm", dataKey(), data.subarray(0, 12));
	decipher.setAAD(Buffer.from(context));
	decipher.setAuthTag(data.subarray(12, 28));
	return Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]);
}

function normalizeDonor(input: Donor): Donor {
	const name = input.name.trim().replace(/\s+/gu, " ");
	const taxId = input.taxId.trim().toUpperCase().replace(/[\s.-]/gu, "");
	const email = input.email.trim().toLowerCase();
	const address = input.address?.trim().replace(/\s+/gu, " ");
	if (name.length < 2 || name.length > 150 || /[\x00-\x1f\x7f]/u.test(name)
		|| !/^[A-Z0-9]{4,24}$/.test(taxId) || email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)
		|| (address && (address.length < 5 || address.length > 250 || /[\x00-\x1f\x7f]/u.test(address)))) {
		throw new Error("invalid_donor");
	}
	return { name, taxId, email, ...(address ? { address } : {}) };
}

export async function prepareDonor(ref: string, input: Donor): Promise<string> {
	if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(ref)) throw new Error("invalid_donor_reference");
	const donor = normalizeDonor(input);
	const identity = JSON.stringify(donor);
	const identityHash = privateHash("donor", identity);
	const db = await database();
	await db.execute({
		sql: "INSERT OR IGNORE INTO donation_donor(ref, tax_hash, identity, identity_hash) VALUES (?, ?, ?, ?)",
		args: [ref, privateHash("tax-id", donor.taxId), encrypt(identity, ref), identityHash],
	});
	const result = await db.execute({ sql: "SELECT identity_hash FROM donation_donor WHERE ref = ?", args: [ref] });
	if (result.rows[0]?.identity_hash !== identityHash) throw new Error("invalid_donor_reference");
	return ref;
}

export async function getCampaignOpen(): Promise<boolean> {
	const result = await (await database()).execute("SELECT open FROM donation_campaign WHERE id = 1");
	return result.rows[0]?.open === 1;
}

export async function setCampaignOpen(open: boolean): Promise<void> {
	await (await database()).execute({ sql: "UPDATE donation_campaign SET open = ? WHERE id = 1", args: [open ? 1 : 0] });
}

const madridDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid", dateStyle: "short" });

export function madridDonationDate(seconds: number): string {
	return madridDate.format(new Date(seconds * 1000));
}

export async function recordDonation(input: {
	reference: string;
	purpose: DonationPurpose;
	frequency: DonationFrequency;
	date: string;
	amount: number;
	donorRef?: string;
	charges: { id: string; refunded: number }[];
}): Promise<void> {
	const db = await database();
	await db.batch([
		{
			sql: `INSERT INTO donation_payment(reference, purpose, frequency, date, amount, donor_ref)
				VALUES (?, ?, ?, ?, ?, (SELECT ref FROM donation_donor WHERE ref = ?))
				ON CONFLICT(reference) DO UPDATE SET donor_ref = COALESCE(donation_payment.donor_ref, excluded.donor_ref)`,
			args: [input.reference, input.purpose, input.frequency, input.date, input.amount, input.donorRef ?? null],
		},
		...input.charges.map(({ id, refunded }) => ({
			sql: `INSERT INTO donation_charge(id, reference, refunded) VALUES (?, ?, ?)
				ON CONFLICT(id) DO UPDATE SET
				reference = COALESCE(donation_charge.reference, excluded.reference),
				refunded = MAX(donation_charge.refunded, excluded.refunded)`,
			args: [id, input.reference, refunded],
		})),
	], "write");
}

export async function recordDonationRefund(chargeId: string, refunded: number): Promise<void> {
	await (await database()).execute({
		sql: `INSERT INTO donation_charge(id, refunded) VALUES (?, ?)
			ON CONFLICT(id) DO UPDATE SET refunded = MAX(donation_charge.refunded, excluded.refunded)`,
		args: [chargeId, refunded],
	});
}

export async function isKnownDonationCharge(chargeId: string): Promise<boolean> {
	const result = await (await database()).execute({
		sql: "SELECT 1 FROM donation_charge WHERE id = ?",
		args: [chargeId],
	});
	return result.rows.length > 0;
}

export async function linkDonationDonor(input: { reference: string; donor: Donor }): Promise<void> {
	const db = await database();
	const result = await db.execute({
		sql: "SELECT 1 FROM donation_payment WHERE reference = ? AND donor_ref IS NULL",
		args: [input.reference],
	});
	if (!result.rows.length) throw new Error("unknown_donation");
	const donorRef = await prepareDonor(randomUUID(), input.donor);
	const linked = await db.execute({
		sql: "UPDATE donation_payment SET donor_ref = ? WHERE reference = ? AND donor_ref IS NULL",
		args: [donorRef, input.reference],
	});
	if (!linked.rowsAffected) {
		await db.execute({ sql: "DELETE FROM donation_donor WHERE ref = ?", args: [donorRef] });
		throw new Error("donation_already_identified");
	}
}

export async function addManualDonation(input: {
	reference: string; date: string; purpose: DonationPurpose; amount: number; donor: Donor;
}): Promise<void> {
	const reference = input.reference.trim();
	const date = new Date(`${input.date}T00:00:00Z`);
	if (!/^[\w][\w ./-]{0,95}$/u.test(reference) || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)
		|| Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input.date
		|| input.date > madridDonationDate(Date.now() / 1000) || input.date < "2000-01-01"
		|| !Number.isSafeInteger(input.amount) || input.amount <= 0
		|| (input.purpose !== "manto" && input.purpose !== "general")) throw new Error("invalid_donation");
	const db = await database();
	const donorRef = await prepareDonor(randomUUID(), input.donor);
	const result = await db.execute({
		sql: `INSERT OR IGNORE INTO donation_payment(reference, purpose, frequency, date, amount, donor_ref)
			VALUES (?, ?, 'once', ?, ?, ?)`,
		args: [`manual:${reference}`, input.purpose, input.date, input.amount, donorRef],
	});
	if (!result.rowsAffected) {
		const existing = await db.execute({
			sql: `SELECT p.date, p.purpose, p.amount, d.identity_hash
				FROM donation_payment p JOIN donation_donor d ON d.ref = p.donor_ref WHERE p.reference = ?`,
			args: [`manual:${reference}`],
		});
		await db.execute({ sql: "DELETE FROM donation_donor WHERE ref = ?", args: [donorRef] });
		const payment = existing.rows[0];
		if (!payment || payment.date !== input.date || payment.purpose !== input.purpose
			|| payment.amount !== input.amount || payment.identity_hash !== privateHash("donor", JSON.stringify(normalizeDonor(input.donor)))) {
			throw new Error("duplicate_donation");
		}
	}
}

function deliveryMode(): DeliveryMode {
	return process.env.DONATIONS_EMAIL_MODE === "email" ? "email" : "preview";
}

function certificateKey(year: number, recipient: AnnualRecipient, mode: DeliveryMode): string {
	return privateHash("certificate", JSON.stringify([mode, year, recipient.version]));
}

function toDonationLine(row: Row): DonationLine {
	return {
		reference: String(row.reference),
		date: String(row.date),
		purpose: row.purpose === "manto" ? "manto" : "general",
		amount: Number(row.amount),
		refunded: Number(row.refunded),
	};
}

export async function listAnnualDonations(year: number): Promise<{
	recipients: AnnualRecipient[];
	unidentifiedCount: number;
	unidentified: DonationLine[];
}> {
	if (!Number.isInteger(year) || year < 2000 || year > 9998) throw new Error("invalid_exercise");
	const db = await database();
	const payments = await db.execute({
		sql: `SELECT p.*, MIN(p.amount, COALESCE(r.refunded, 0)) AS refunded, d.ref, d.tax_hash, d.identity, d.created_at
			FROM donation_payment p
			LEFT JOIN (SELECT reference, SUM(refunded) AS refunded FROM donation_charge GROUP BY reference) r ON r.reference = p.reference
			LEFT JOIN donation_donor d ON d.ref = p.donor_ref
			WHERE p.date >= ? AND p.date < ?
			ORDER BY d.created_at DESC, p.date, p.reference`,
		args: [`${year}-01-01`, `${year + 1}-01-01`],
	});
	const recipients = new Map<string, AnnualRecipient>();
	const unidentified: DonationLine[] = [];
	for (const payment of payments.rows) {
		const line = toDonationLine(payment);
		const net = line.amount - line.refunded;
		const id = payment.tax_hash;
		if (typeof id !== "string" || typeof payment.identity !== "string" || typeof payment.ref !== "string") {
			if (net > 0) unidentified.push(line);
			continue;
		}
		const identity = JSON.parse(decrypt(payment.identity, payment.ref).toString("utf8")) as Donor;
		let recipient = recipients.get(id);
		if (!recipient) {
			recipient = {
				...identity,
				id, version: "", total: 0, donations: [], sentAt: null, deliveryMode: null,
			};
			recipients.set(id, recipient);
		}
		recipient.address ??= identity.address;
		recipient.total += net;
		recipient.donations.push(line);
	}
	const people = [...recipients.values()].filter((recipient) => recipient.total > 0);
	for (const recipient of people) {
		recipient.donations.sort((a, b) => a.date.localeCompare(b.date) || a.reference.localeCompare(b.reference));
		recipient.version = privateHash("certificate-data", JSON.stringify([
			recipient.id, recipient.name, recipient.email, recipient.address ?? null, recipient.donations,
		]));
	}
	for (let start = 0; start < people.length; start += 100) {
		const group = people.slice(start, start + 100);
		const keys = new Map(group.map((recipient) => [certificateKey(year, recipient, deliveryMode()), recipient]));
		const sent = await db.execute({
			sql: `SELECT certificate_key, delivery_mode, sent_at FROM donation_certificate_delivery
				WHERE state = 'sent' AND certificate_key IN (${group.map(() => "?").join(",")})`,
			args: [...keys.keys()],
		});
		for (const row of sent.rows) {
			const recipient = keys.get(String(row.certificate_key));
			if (!recipient) continue;
			recipient.sentAt = String(row.sent_at);
			recipient.deliveryMode = row.delivery_mode === "email" ? "email" : "preview";
		}
	}
	return { recipients: people.sort((a, b) => a.name.localeCompare(b.name, "es")), unidentifiedCount: unidentified.length, unidentified };
}

export async function recordCertificateDelivery(input: {
	year: number; recipientId: string; expectedVersion: string; pdf: Uint8Array;
}): Promise<DeliveryMode | "already-sent"> {
	const { recipients } = await listAnnualDonations(input.year);
	const recipient = recipients.find(({ id }) => id === input.recipientId);
	if (!recipient || input.pdf.length < 5 || input.pdf.length > 8 * 1024 * 1024
		|| Buffer.from(input.pdf.subarray(0, 5)).toString() !== "%PDF-") throw new Error("invalid_certificate");
	if (recipient.version !== input.expectedVersion) throw new Error("certificate_changed");
	const mode = deliveryMode();
	const key = certificateKey(input.year, recipient, mode);
	const db = await database();
	const isEmail = mode === "email";
	const from = process.env.DONATIONS_EMAIL_FROM;
	const apiKey = process.env.DONATIONS_EMAIL_RESEND_API_KEY;
	if (isEmail && (process.env.DONATIONS_STRIPE_MODE !== "live" || !from || !apiKey)) {
		throw new Error("certificate_email_unavailable");
	}
	const claimed = await db.execute({
		sql: `INSERT OR IGNORE INTO donation_certificate_delivery(certificate_key, delivery_mode, state, encrypted_pdf, sent_at)
			VALUES (?, ?, ?, ?, ?)`,
		args: [key, mode, isEmail ? "sending" : "sent", encrypt(input.pdf, key), isEmail ? null : new Date().toISOString()],
	});
	let attachment: Uint8Array = input.pdf;
	if (!claimed.rowsAffected) {
		const current = await db.execute({
			sql: "SELECT state, encrypted_pdf, created_at FROM donation_certificate_delivery WHERE certificate_key = ?",
			args: [key],
		});
		const delivery = current.rows[0];
		if (delivery?.state === "sent") return "already-sent";
		const expires = Date.parse(String(delivery?.created_at)) + 23 * 60 * 60 * 1000;
		// Resend retains idempotency keys for 24 hours. Retry the original attachment inside that window.
		if (!isEmail || !(Date.now() < expires) || typeof delivery?.encrypted_pdf !== "string") {
			throw new Error("certificate_email_pending");
		}
		attachment = decrypt(delivery.encrypted_pdf, key);
	}
	if (!isEmail) return "preview";
	const response = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${apiKey}`,
			"Content-Type": "application/json",
			"Idempotency-Key": `donativo-${createHash("sha256").update(key).digest("hex")}`,
		},
		body: JSON.stringify({
			from, to: [recipient.email],
			subject: `Certificado de donativos · ${input.year}`,
			text: "Adjuntamos el certificado de los donativos que has realizado durante el ejercicio. Gracias por tu aportación.",
			attachments: [{ filename: `certificado-donativos-${input.year}.pdf`, content: Buffer.from(attachment).toString("base64") }],
		}),
		signal: AbortSignal.timeout(12_000),
	});
	if (!response.ok) {
		if ([400, 401, 403, 422, 429].includes(response.status)) {
			await db.execute({ sql: "DELETE FROM donation_certificate_delivery WHERE certificate_key = ? AND state = 'sending'", args: [key] });
		}
		throw new Error("certificate_email_unavailable");
	}
	const delivered = await response.json() as { id?: string };
	if (!delivered.id) throw new Error("certificate_email_pending");
	await db.execute({
		sql: "UPDATE donation_certificate_delivery SET state = 'sent', provider_id = ?, sent_at = ? WHERE certificate_key = ?",
		args: [delivered.id, new Date().toISOString(), key],
	});
	return "email";
}
