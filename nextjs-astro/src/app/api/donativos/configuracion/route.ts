import {
	annualAmounts,
	monthlyAmounts,
} from "@/lib/donations/catalog";
import { getCampaignOpen, isDonationStoreConfigured } from "@/lib/donations/store";
import { getStripe } from "@/lib/donations/stripe";

function json(body: unknown): Response {
	return Response.json(body, {
		headers: { "Cache-Control": "no-store, max-age=0" },
	});
}

function isLocalhost(hostname: string): boolean {
	return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}

function hasTrustedSiteOrigin(request: Request): boolean {
	const configured = process.env.STRIPE_DONATIONS_SITE_URL;
	if (configured) {
		try {
			const url = new URL(configured);
			const isLocal = isLocalhost(url.hostname);
			return (
				(url.protocol === "https:" || (isLocal && url.protocol === "http:")) &&
				url.username === "" &&
				url.password === "" &&
				url.pathname === "/" &&
				url.search === "" &&
				url.hash === ""
			);
		} catch {
			return false;
		}
	}

	if (process.env.NODE_ENV !== "development") return false;
	try {
		const url = new URL(request.url);
		return isLocalhost(url.hostname) && url.protocol === "http:";
	} catch {
		return false;
	}
}

function getPortalUrl(stripeConfigured: boolean): string | null {
	const configured = process.env.STRIPE_DONATIONS_PORTAL_URL;
	if (!configured || !stripeConfigured || process.env.DONATIONS_STRIPE_MODE !== "test") return null;

	try {
		const url = new URL(configured);
		const testPortalPath = /^\/p\/login\/test_[A-Za-z0-9]+\/?$/.test(url.pathname);
		if (
			url.protocol !== "https:" ||
			url.hostname !== "billing.stripe.com" ||
			url.port !== "" ||
			url.username !== "" ||
			url.password !== "" ||
			url.search !== "" ||
			url.hash !== "" ||
			!testPortalPath
		) {
			return null;
		}
		return url.toString();
	} catch {
		return null;
	}
}

async function getCampaignState(): Promise<boolean | null> {
	if (!isDonationStoreConfigured()) return null;
	try {
		return await getCampaignOpen();
	} catch {
		return null;
	}
}

export async function GET(request: Request): Promise<Response> {
	const campaignState = await getCampaignState();
	let stripeConfigured = false;
	try {
		getStripe();
		stripeConfigured = true;
	} catch {
		stripeConfigured = false;
	}
	const enabled = campaignState !== null && stripeConfigured && hasTrustedSiteOrigin(request);
	const availablePrices = enabled
		? {
			month: [...monthlyAmounts] as number[],
			year: [...annualAmounts] as number[],
		}
		: undefined;

	const payload: {
		enabled: boolean;
		preview: boolean;
		campaignOpen: boolean;
		portalUrl: string | null;
		availablePrices?: { month: number[]; year: number[] };
	} = {
		enabled,
		preview: !enabled && (process.env.NODE_ENV === "development" || process.env.DONATIONS_STRIPE_MODE === "test"),
		campaignOpen: campaignState ?? true,
		portalUrl: getPortalUrl(stripeConfigured),
	};
	if (availablePrices) payload.availablePrices = availablePrices;
	return json(payload);
}
