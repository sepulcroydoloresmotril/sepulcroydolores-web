import { donationFlow } from "./catalog";
import { getStripe, isDonationLiveMode } from "./stripe";

export async function expireOpenMantleSessions(): Promise<void> {
	const stripe = getStripe();
	for await (const session of stripe.checkout.sessions.list({ status: "open", limit: 100 })) {
		if (session.livemode !== isDonationLiveMode()
			|| session.metadata?.cofradia_flow !== donationFlow
			|| session.metadata.donation_purpose !== "manto") continue;
		try {
			await stripe.checkout.sessions.expire(session.id);
		} catch (error) {
			const current = await stripe.checkout.sessions.retrieve(session.id);
			if (current.status === "open") throw error;
		}
	}
}
