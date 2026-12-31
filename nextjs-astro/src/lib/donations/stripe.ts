import Stripe from "stripe";

let stripeClient: Stripe | undefined;
let stripeClientKey: string | undefined;

export function isDonationLiveMode(): boolean {
	const key = process.env.STRIPE_DONATIONS_SECRET_KEY ?? "";
	return process.env.DONATIONS_STRIPE_MODE === "live" || /^(?:sk|rk)_live_/.test(key);
}

export function getStripe(): Stripe {
	const key = process.env.STRIPE_DONATIONS_SECRET_KEY ?? "";

	if (
		process.env.DONATIONS_STRIPE_MODE !== "test" ||
		isDonationLiveMode() ||
		key !== key.trim() ||
		!/^(?:sk|rk)_test_[A-Za-z0-9]+$/.test(key)
	) {
		throw new Error("Donations are unavailable");
	}

	if (stripeClient && stripeClientKey === key) return stripeClient;

	stripeClient = new Stripe(key, {
		apiVersion: Stripe.API_VERSION,
		typescript: true,
		maxNetworkRetries: 2,
	});
	stripeClientKey = key;

	return stripeClient;
}
