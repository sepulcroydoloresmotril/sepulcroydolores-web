import Stripe from "stripe";
import {
	annualAmounts,
	donationFlow,
	maxDonationAmount,
	minDonationAmount,
	monthlyAmounts,
	priceLookupKey,
	type DonationFrequency,
	type DonationLocale,
	type DonationPurpose,
} from "@/lib/donations/catalog";
import { getCampaignOpen, isDonationStoreConfigured, prepareDonor } from "@/lib/donations/store";
import { getStripe } from "@/lib/donations/stripe";

const MAX_BODY_BYTES = 8_192;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const DONOR_NAME_MAX = 150;
const TAX_ID_MAX = 40;
const EMAIL_MAX = 254;
const excludedPaymentMethods: Stripe.Checkout.SessionCreateParams.ExcludedPaymentMethodType[] = [
	"acss_debit", "affirm", "afterpay_clearpay", "alipay", "alma", "amazon_pay",
	"au_becs_debit", "bacs_debit", "bancontact", "billie", "bizum", "blik", "boleto",
	"cashapp", "crypto", "customer_balance", "eps", "fpx", "giropay", "grabpay", "ideal",
	"kakao_pay", "klarna", "konbini", "kr_card", "mb_way", "mobilepay", "multibanco",
	"naver_pay", "nz_bank_account", "oxxo", "p24", "pay_by_bank", "payco", "paynow",
	"paypal", "paypay", "payto", "pix", "promptpay", "revolut_pay", "samsung_pay",
	"satispay", "scalapay", "sepa_debit", "sequra", "sofort", "sunbit", "swish",
	"twint", "upi", "us_bank_account", "wechat_pay", "zip",
];

type DonorInput = { name: string; taxId: string; email: string; address?: string };
type CheckoutInput = {
	purpose: DonationPurpose;
	frequency: DonationFrequency;
	amount: number;
	locale: DonationLocale;
	attemptId: string;
	donor?: DonorInput;
};

class RouteError extends Error {
	constructor(
		readonly code: string,
		readonly status: number,
	) {
		super(code);
	}
}

function json(body: unknown, status = 200): Response {
	return Response.json(body, {
		status,
		headers: { "Cache-Control": "no-store, max-age=0" },
	});
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLocalhost(hostname: string): boolean {
	return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}

function getSiteOrigin(request: Request): string | null {
	const configured = process.env.STRIPE_DONATIONS_SITE_URL;
	if (configured) {
		try {
			const url = new URL(configured);
			const isLocal = isLocalhost(url.hostname);
			if (
				(url.protocol !== "https:" && !(isLocal && url.protocol === "http:")) ||
				url.username !== "" ||
				url.password !== "" ||
				url.pathname !== "/" ||
				url.search !== "" ||
				url.hash !== ""
			) {
				return null;
			}
			return url.origin;
		} catch {
			return null;
		}
	}

	if (process.env.NODE_ENV !== "development") return null;
	try {
		const url = new URL(request.url);
		return isLocalhost(url.hostname) && url.protocol === "http:" ? url.origin : null;
	} catch {
		return null;
	}
}

function assertRequestOrigin(request: Request, allowedOrigin: string): void {
	const origin = request.headers.get("origin");
	if (!origin) throw new RouteError("origin_not_allowed", 403);

	try {
		const parsed = new URL(origin);
		if (
			parsed.origin !== origin ||
			parsed.username !== "" ||
			parsed.password !== "" ||
			parsed.origin !== allowedOrigin
		) {
			throw new RouteError("origin_not_allowed", 403);
		}
	} catch (error) {
		if (error instanceof RouteError) throw error;
		throw new RouteError("origin_not_allowed", 403);
	}
}

async function readJsonBody(request: Request): Promise<unknown> {
	const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
	if (contentType !== "application/json") throw new RouteError("invalid_content_type", 415);

	const contentLength = request.headers.get("content-length");
	if (contentLength) {
		const length = Number(contentLength);
		if (!Number.isSafeInteger(length) || length < 0) throw new RouteError("invalid_body", 400);
		if (length > MAX_BODY_BYTES) throw new RouteError("payload_too_large", 413);
	}

	if (!request.body) throw new RouteError("invalid_body", 400);
	const reader = request.body.getReader();
	const chunks: Uint8Array[] = [];
	let totalBytes = 0;

	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			totalBytes += value.byteLength;
			if (totalBytes > MAX_BODY_BYTES) {
				await reader.cancel();
				throw new RouteError("payload_too_large", 413);
			}
			chunks.push(value);
		}
	} catch (error) {
		if (error instanceof RouteError) throw error;
		throw new RouteError("invalid_body", 400);
	}

	const bytes = new Uint8Array(totalBytes);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}

	try {
		return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) as unknown;
	} catch {
		throw new RouteError("invalid_json", 400);
	}
}

function validateDonor(value: unknown): DonorInput {
	if (!isRecord(value)) throw new RouteError("invalid_donor", 400);
	if (Object.keys(value).some((key) => !["name", "taxId", "email", "address"].includes(key))) {
		throw new RouteError("invalid_donor", 400);
	}

	const { name, taxId, email, address } = value;
	if (
		typeof name !== "string" ||
		typeof taxId !== "string" ||
		typeof email !== "string" ||
		name.trim().length === 0 ||
		taxId.trim().length === 0 ||
		email.trim().length === 0 ||
		name.length > DONOR_NAME_MAX ||
		taxId.length > TAX_ID_MAX ||
		email.length > EMAIL_MAX ||
		(address !== undefined && (typeof address !== "string" || address.trim().length < 5 || address.length > 250)) ||
		/[\u0000-\u001f\u007f]/.test(name) ||
		/[\u0000-\u001f\u007f]/.test(taxId) ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
	) {
		throw new RouteError("invalid_donor", 400);
	}

	return { name: name.trim(), taxId: taxId.trim(), email: email.trim(), ...(typeof address === "string" ? { address: address.trim() } : {}) };
}

function validateInput(value: unknown): CheckoutInput {
	if (!isRecord(value)) throw new RouteError("invalid_request", 400);
	const allowedKeys = new Set(["purpose", "frequency", "amount", "locale", "attemptId", "donor"]);
	if (Object.keys(value).some((key) => !allowedKeys.has(key))) {
		throw new RouteError("invalid_request", 400);
	}

	const { purpose, frequency, amount, locale, attemptId } = value;
	if (purpose !== "manto" && purpose !== "general") throw new RouteError("invalid_request", 400);
	if (frequency !== "once" && frequency !== "month" && frequency !== "year") {
		throw new RouteError("invalid_request", 400);
	}
	if (purpose === "manto" && frequency !== "once") throw new RouteError("invalid_request", 400);
	if (locale !== "es" && locale !== "en") throw new RouteError("invalid_request", 400);
	if (typeof attemptId !== "string" || !UUID_PATTERN.test(attemptId)) {
		throw new RouteError("invalid_request", 400);
	}
	if (
		typeof amount !== "number" ||
		!Number.isSafeInteger(amount) ||
		amount < minDonationAmount ||
		amount > maxDonationAmount
	) {
		throw new RouteError("invalid_amount", 400);
	}

	const donor = value.donor === undefined ? undefined : validateDonor(value.donor);
	return {
		purpose,
		frequency,
		amount,
		locale,
		attemptId: attemptId.toLowerCase(),
		...(donor ? { donor } : {}),
	};
}

async function campaignState(): Promise<boolean> {
	try {
		return await getCampaignOpen();
	} catch {
		throw new RouteError("checkout_unavailable", 503);
	}
}

function isConfiguredProduct(value: string | undefined): value is string {
	return Boolean(value && /^[A-Za-z0-9][A-Za-z0-9_-]{1,99}$/.test(value));
}

function getProductId(purpose: DonationPurpose): string | null {
	const value = purpose === "manto"
		? process.env.STRIPE_DONATIONS_MANTLE_PRODUCT_ID
		: process.env.STRIPE_DONATIONS_GENERAL_PRODUCT_ID;
	return isConfiguredProduct(value) ? value : null;
}

function getRecurringProductId(): string | null {
	const value = process.env.STRIPE_DONATIONS_RECURRING_PRODUCT_ID;
	return isConfiguredProduct(value) ? value : null;
}

function getPaymentMethodConfiguration(): string | null {
	const value = process.env.STRIPE_DONATIONS_PAYMENT_METHOD_CONFIGURATION;
	if (!value) return null;
	return /^pmc_[A-Za-z0-9]+$/.test(value) ? value : null;
}

async function getRecurringPrice(
	stripe: Stripe,
	frequency: "month" | "year",
	amount: number,
	productId: string,
): Promise<string> {
	const lookupKey = priceLookupKey(frequency, amount);
	const prices = await stripe.prices.list({ lookup_keys: [lookupKey], active: true, limit: 2 });
	const price = prices.data.length === 1 ? prices.data[0] : undefined;
	if (
		!price ||
		!price.active ||
		price.livemode ||
		(typeof price.product === "string" ? price.product : price.product.id) !== productId ||
		price.lookup_key !== lookupKey ||
		price.currency !== "eur" ||
		price.unit_amount !== amount ||
		price.type !== "recurring" ||
		price.recurring?.interval !== frequency ||
		price.recurring.interval_count !== 1
	) {
		throw new RouteError("price_unavailable", 503);
	}
	return price.id;
}

function getReturnUrls(origin: string, locale: DonationLocale): { successUrl: string; cancelUrl: string } {
	const localePrefix = locale === "en" ? "en/" : "";
	const base = `${origin}/${localePrefix}obra-social/colabora`;
	return {
		successUrl: `${base}?donation=success&session_id={CHECKOUT_SESSION_ID}`,
		cancelUrl: `${base}?donation=cancel`,
	};
}

function isHostedCheckoutUrl(value: string | null): value is string {
	if (!value) return false;
	try {
		const url = new URL(value);
		return url.protocol === "https:" && url.hostname === "checkout.stripe.com" && url.username === "" && url.password === "";
	} catch {
		return false;
	}
}

export async function POST(request: Request): Promise<Response> {
	try {
		const origin = getSiteOrigin(request);
		if (!origin) throw new RouteError("checkout_unavailable", 503);
		assertRequestOrigin(request, origin);
		const input = validateInput(await readJsonBody(request));

		if (!isDonationStoreConfigured()) throw new RouteError("checkout_unavailable", 503);
		const open = await campaignState();
		if (input.purpose === "manto" && !open) {
			throw new RouteError("campaign_closed", 409);
		}

		let stripe: Stripe;
		try {
			stripe = getStripe();
		} catch {
			throw new RouteError("checkout_unavailable", 503);
		}

		const productId = input.frequency === "once" ? getProductId(input.purpose) : getRecurringProductId();
		if (!productId) throw new RouteError("checkout_unavailable", 503);
		const recurringIsPreset = input.frequency === "month"
			? monthlyAmounts.includes(input.amount as (typeof monthlyAmounts)[number])
			: input.frequency === "year"
				? annualAmounts.includes(input.amount as (typeof annualAmounts)[number])
				: false;
		const recurringPriceId = input.frequency === "once" || !recurringIsPreset
			? null
			: await getRecurringPrice(stripe, input.frequency, input.amount, productId);

		const paymentMethodConfigurationValue = process.env.STRIPE_DONATIONS_PAYMENT_METHOD_CONFIGURATION;
		const paymentMethodConfiguration = getPaymentMethodConfiguration();
		if (paymentMethodConfigurationValue && !paymentMethodConfiguration) {
			throw new RouteError("checkout_unavailable", 503);
		}

		const metadata: Stripe.MetadataParam = {
			cofradia_flow: donationFlow,
			donation_purpose: input.purpose,
			donation_frequency: input.frequency,
		};
		if (input.donor) {
			let donorRef: string;
			try {
				donorRef = await prepareDonor(input.attemptId, input.donor);
			} catch (error) {
				if (error instanceof Error && error.message === "invalid_donor") {
					throw new RouteError("invalid_donor", 400);
				}
				if (error instanceof Error && error.message === "invalid_donor_reference") {
					throw new RouteError("invalid_request", 409);
				}
				throw new RouteError("donor_unavailable", 503);
			}
			if (!donorRef || donorRef.length > 200) throw new RouteError("donor_unavailable", 503);
			metadata.donor_ref = donorRef;
		}

		if (input.purpose === "manto" && !(await campaignState())) {
			throw new RouteError("campaign_closed", 409);
		}

		const { successUrl, cancelUrl } = getReturnUrls(origin, input.locale);
		const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = input.frequency === "once"
			? {
				price_data: {
					currency: "eur",
					product: productId,
					unit_amount: input.amount,
				},
				quantity: 1,
			}
			: recurringPriceId
				? { price: recurringPriceId, quantity: 1 }
				: {
					price_data: {
						currency: "eur",
						product: productId,
						unit_amount: input.amount,
						recurring: { interval: input.frequency as "month" | "year", interval_count: 1 },
					},
					quantity: 1,
				};
		const sessionParams: Stripe.Checkout.SessionCreateParams = {
			mode: input.frequency === "once" ? "payment" : "subscription",
			line_items: [lineItem],
			success_url: successUrl,
			cancel_url: cancelUrl,
			locale: input.locale,
			metadata,
			integration_identifier: "cofradia-donativos-kdmgfbaz",
			adaptive_pricing: { enabled: false },
			excluded_payment_method_types: excludedPaymentMethods,
			wallet_options: { link: { display: "never" } },
			...(paymentMethodConfiguration ? { payment_method_configuration: paymentMethodConfiguration } : {}),
		};
		if (input.frequency === "once") {
			sessionParams.payment_intent_data = { metadata };
		} else {
			sessionParams.subscription_data = { metadata };
		}

		const session = await stripe.checkout.sessions.create(sessionParams, {
			idempotencyKey: `${donationFlow}_${input.attemptId}`,
		});

		if (input.purpose === "manto" && !(await getCampaignOpen().catch(() => false))) {
			if (session.status === "open") {
				try {
					await stripe.checkout.sessions.expire(session.id);
				} catch {
					// The closed campaign remains gated even if Checkout already moved past the open state.
				}
			}
			throw new RouteError("campaign_closed", 409);
		}

		if (!isHostedCheckoutUrl(session.url)) throw new RouteError("checkout_unavailable", 503);
		return json({ url: session.url });
	} catch (error) {
		if (error instanceof RouteError) return json({ code: error.code }, error.status);
		return json({ code: "checkout_unavailable" }, 503);
	}
}
