export type DonationPurpose = "manto" | "general";
export type DonationFrequency = "once" | "month" | "year";
export type DonationLocale = "es" | "en";

export const donationFlow = "donativos_v1";
export const oneTimeAmounts = [500, 1000, 2500, 5000, 10000] as const;
export const monthlyAmounts = [500, 1000, 2500, 5000] as const;
export const annualAmounts = [12000, 25000, 50000] as const;
export const mantleSuggestedAmount = 2500;
export const minDonationAmount = 50;
export const maxDonationAmount = 5000000;

export function priceLookupKey(frequency: "month" | "year", amount: number) {
	return `cofradia_donativo_${frequency}_${amount}_eur`;
}
