"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
	annualAmounts,
	maxDonationAmount,
	mantleSuggestedAmount,
	minDonationAmount,
	monthlyAmounts,
	oneTimeAmounts,
	type DonationFrequency,
	type DonationPurpose,
} from "@/lib/donations/catalog";
import type { Locale } from "@/lib/i18n";

type Copy = {
	title: string;
	intro: string;
	purposeLabel: string;
	purposeManto: string;
	purposeGeneral: string;
	mantoNote: string;
	generalNote: string;
	campaignClosed: string;
	frequencyLabel: string;
	once: string;
	month: string;
	year: string;
	amountLabel: string;
	custom: string;
	customLabel: string;
	customMonthLabel: string;
	customYearLabel: string;
	customHint: string;
	customInvalid: string;
	suggested: string;
	chargeOnce: string;
	chargeMonth: string;
	chargeYear: string;
	donorOptIn: string;
	donorInfo: string;
	donorDetails: string;
	fiscalName: string;
	fiscalAddress: string;
	taxId: string;
	email: string;
	continue: string;
	working: string;
	loading: string;
	notAvailable: string;
	preview: string;
	checkoutError: string;
	cancelled: string;
	checking: string;
	paid: string;
	pending: string;
	expired: string;
	statusError: string;
	recheck: string;
	portal: string;
};

type PriceLists = { month?: number[]; year?: number[] };
type DonationConfig = {
	enabled: boolean;
	preview: boolean;
	campaignOpen: boolean;
	portalUrl: string | null;
	availablePrices: PriceLists;
};
type DonationReturn = { kind: "cancelled" | "checking" | "paid" | "pending" | "expired" | "error"; amount?: number | null };
type DonationStatusResponse = { status?: unknown; amount?: unknown };
type Donor = { name: string; taxId: string; email: string; address: string };
type CheckoutPayload = {
	purpose: DonationPurpose;
	frequency: DonationFrequency;
	amount: number;
	locale: Locale;
	donor?: Donor;
};

const textFieldClass = "w-full border border-line-strong bg-surface px-3 py-2.5 font-lato text-base text-brand-black placeholder:text-muted focus:border-[color:var(--donation-wine-text)] focus:outline-none dark:bg-surface-2 dark:text-brand-pearl";
const optionClass = "flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-line-strong bg-surface px-3 py-2 text-center font-lato text-sm font-bold text-brand-black transition-colors hover:border-[color:var(--donation-wine-text)] hover:text-[color:var(--donation-wine-text)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[color:var(--donation-wine-text)] dark:bg-surface-2 dark:text-brand-pearl";

function subscribeToLocation(onChange: () => void) {
	window.addEventListener("popstate", onChange);
	return () => window.removeEventListener("popstate", onChange);
}

function getLocationSearch() {
	return window.location.search;
}

function getServerSearch() {
	return "";
}

function clearDonationReturnQuery() {
	const params = new URLSearchParams(window.location.search);
	params.delete("donation");
	params.delete("session_id");
	const remainingQuery = params.toString();
	window.history.replaceState(
		window.history.state,
		"",
		`${window.location.pathname}${remainingQuery ? `?${remainingQuery}` : ""}${window.location.hash}`,
	);
}

async function fetchDonationStatus(sessionId: string): Promise<DonationStatusResponse> {
	const response = await fetch(`/api/donativos/estado?session_id=${encodeURIComponent(sessionId)}`, { cache: "no-store" });
	if (!response.ok) throw new Error("Donation status unavailable");
	return response.json() as Promise<DonationStatusResponse>;
}

function safeHttpsUrl(value: unknown): string | null {
	if (typeof value !== "string") return null;
	try {
		const url = new URL(value);
		return url.protocol === "https:" ? url.toString() : null;
	} catch {
		return null;
	}
}

function cleanPriceList(value: unknown): number[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return value.filter((amount): amount is number =>
		Number.isSafeInteger(amount) && amount >= minDonationAmount && amount <= maxDonationAmount,
	);
}

function amountFromEuros(value: string): number | null {
	const normalized = value.trim().replace(",", ".");
	if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;
	const [euros, cents = ""] = normalized.split(".");
	const amount = Number(euros) * 100 + Number(cents.padEnd(2, "0"));
	return Number.isSafeInteger(amount) && amount >= minDonationAmount && amount <= maxDonationAmount
		? amount
		: null;
}

function formatAmount(amount: number, locale: Locale): string {
	return new Intl.NumberFormat(locale === "en" ? "en-GB" : "es-ES", {
		style: "currency",
		currency: "EUR",
	}).format(amount / 100);
}

export default function DonativosCheckout({ locale, copy }: { locale: Locale; copy: Copy }) {
	const locationSearch = useSyncExternalStore(subscribeToLocation, getLocationSearch, getServerSearch);
	const returnParams = new URLSearchParams(locationSearch);
	const returnResult = returnParams.get("donation");
	const returnSessionId = returnParams.get("session_id");
	const [config, setConfig] = useState<DonationConfig | null>(null);
	const [configState, setConfigState] = useState<"loading" | "ready" | "error">("loading");
	const [purpose, setPurpose] = useState<DonationPurpose>("general");
	const [frequency, setFrequency] = useState<DonationFrequency>("once");
	const [presetAmount, setPresetAmount] = useState<number>(oneTimeAmounts[1]);
	const [customSelected, setCustomSelected] = useState(false);
	const [customAmount, setCustomAmount] = useState("");
	const [certificateOptIn, setCertificateOptIn] = useState(false);
	const [fiscalName, setFiscalName] = useState("");
	const [fiscalAddress, setFiscalAddress] = useState("");
	const [taxId, setTaxId] = useState("");
	const [email, setEmail] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [checkoutError, setCheckoutError] = useState(false);
	const [donationReturn, setDonationReturn] = useState<DonationReturn | null>(null);
	const attemptRef = useRef<{ signature: string; id: string } | null>(null);
	const currentDonationReturn = donationReturn ?? (
		returnResult === "cancel" ? { kind: "cancelled" as const }
			: returnResult === "success" && !returnSessionId ? { kind: "error" as const }
				: returnResult === "success" ? { kind: "checking" as const }
					: null
	);

	const applyDonationStatus = useCallback((data: DonationStatusResponse) => {
		const amount = Number.isSafeInteger(data.amount) && (data.amount as number) >= 0
			? data.amount as number
			: null;
		if (data.status === "paid" || data.status === "expired") {
			clearDonationReturnQuery();
			setDonationReturn({ kind: data.status, amount });
		} else if (data.status === "pending") {
			setDonationReturn({ kind: "pending", amount });
		} else {
			setDonationReturn({ kind: "error" });
		}
	}, []);
	const markDonationStatusError = useCallback(() => setDonationReturn({ kind: "error" }), []);

	useEffect(() => {
		let active = true;
		void fetch("/api/donativos/configuracion", { cache: "no-store" })
			.then(async (response) => {
				if (!response.ok) throw new Error("Configuration unavailable");
				const data = await response.json() as {
					enabled?: unknown;
					preview?: unknown;
					campaignOpen?: unknown;
					portalUrl?: unknown;
					availablePrices?: { month?: unknown; year?: unknown };
				};
				if (typeof data.enabled !== "boolean" || typeof data.campaignOpen !== "boolean") {
					throw new Error("Configuration unavailable");
				}
				if (!active) return;
				setConfig({
					enabled: data.enabled,
					preview: data.preview === true,
					campaignOpen: data.campaignOpen,
					portalUrl: safeHttpsUrl(data.portalUrl),
					availablePrices: {
						month: cleanPriceList(data.availablePrices?.month),
						year: cleanPriceList(data.availablePrices?.year),
					},
				});
				setConfigState("ready");
			})
			.catch(() => {
				if (active) setConfigState("error");
			});
		return () => { active = false; };
	}, []);

	useEffect(() => {
		if (returnResult !== "success" && returnResult !== "cancel") return;
		if (returnResult === "cancel" || !returnSessionId) {
			clearDonationReturnQuery();
			return;
		}
		let active = true;
		void fetchDonationStatus(returnSessionId)
			.then((data) => { if (active) applyDonationStatus(data); })
			.catch(() => { if (active) markDonationStatusError(); });
		return () => { active = false; };
	}, [returnResult, returnSessionId, applyDonationStatus, markDonationStatusError]);

	function invalidateAttempt() {
		attemptRef.current = null;
		setCheckoutError(false);
	}

	function amountsFor(nextFrequency: DonationFrequency): readonly number[] {
		if (nextFrequency === "once") return oneTimeAmounts;
		if (nextFrequency === "month") return config?.availablePrices.month ?? monthlyAmounts;
		return config?.availablePrices.year ?? annualAmounts;
	}

	function changePurpose(nextPurpose: DonationPurpose) {
		invalidateAttempt();
		setPurpose(nextPurpose);
		setFrequency("once");
		setCustomSelected(false);
		setCustomAmount("");
		setPresetAmount(nextPurpose === "manto" ? mantleSuggestedAmount : oneTimeAmounts[1]);
	}

	function changeFrequency(nextFrequency: DonationFrequency) {
		invalidateAttempt();
		setFrequency(nextFrequency);
		const nextPrices = amountsFor(nextFrequency);
		setCustomSelected(nextPrices.length === 0);
		setCustomAmount("");
		setPresetAmount(nextPrices[0] ?? 0);
	}

	function statusText(): string | null {
		if (!currentDonationReturn) return null;
		switch (currentDonationReturn.kind) {
			case "cancelled": return copy.cancelled;
			case "checking": return copy.checking;
			case "paid": return `${copy.paid}${currentDonationReturn.amount ? ` ${formatAmount(currentDonationReturn.amount, locale)}.` : ""}`;
			case "pending": return copy.pending;
			case "expired": return copy.expired;
			case "error": return copy.statusError;
		}
	}

	const prices = amountsFor(frequency);
	const parsedCustomAmount = amountFromEuros(customAmount);
	const selectedAmount = customSelected ? parsedCustomAmount : presetAmount;
	const amountIsValid = selectedAmount !== null && Number.isSafeInteger(selectedAmount)
		&& selectedAmount >= minDonationAmount && selectedAmount <= maxDonationAmount;
	const canSubmit = configState === "ready" && config?.enabled === true && !isSubmitting;

	async function submitDonation(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!canSubmit) return;
		if (!amountIsValid || selectedAmount === null) {
			event.currentTarget.querySelector<HTMLInputElement>("#donation-custom-amount")?.focus();
			return;
		}

		const donor = certificateOptIn
			? { name: fiscalName.trim(), taxId: taxId.trim(), email: email.trim(), address: fiscalAddress.trim() }
			: undefined;
		const payload: CheckoutPayload = {
			purpose,
			frequency: purpose === "manto" ? "once" : frequency,
			amount: selectedAmount,
			locale,
			...(donor ? { donor } : {}),
		};
		const signature = JSON.stringify(payload);
		const attemptId = attemptRef.current?.signature === signature
			? attemptRef.current.id
			: window.crypto.randomUUID();
		attemptRef.current = { signature, id: attemptId };

		setIsSubmitting(true);
		setCheckoutError(false);
		try {
			const response = await fetch("/api/donativos/checkout", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...payload, attemptId }),
			});
			const result = await response.json() as { url?: unknown };
			const url = safeHttpsUrl(result.url);
			if (!response.ok || !url) throw new Error("Checkout unavailable");
			window.location.assign(url);
		} catch {
			setCheckoutError(true);
			setIsSubmitting(false);
		}
	}

	const status = statusText();
	const isUnavailable = configState === "error" || (configState === "ready" && !config?.enabled);
	const showForm = configState === "ready" && (config?.enabled || config?.preview);
	const campaignClosed = configState === "ready" && config?.campaignOpen === false;
	const frequencyChoices: { value: DonationFrequency; label: string }[] = [
		{ value: "once", label: copy.once },
		{ value: "month", label: copy.month },
		{ value: "year", label: copy.year },
	];
	const chargeCopy = frequency === "month" ? copy.chargeMonth : frequency === "year" ? copy.chargeYear : copy.chargeOnce;
	const chargeSummary = selectedAmount === null ? null : chargeCopy.replace("{amount}", formatAmount(selectedAmount, locale));
	const customLabel = frequency === "month" ? copy.customMonthLabel : frequency === "year" ? copy.customYearLabel : copy.customLabel;

	return (
		<div id="realizar-un-donativo" className="mt-8 scroll-mt-28 border-y border-line py-8 [--donation-wine:#991b1e] [--donation-wine-text:var(--donation-wine)] dark:[--donation-wine-text:#f38b8d]">
			<div className="grid gap-8 lg:grid-cols-[minmax(14rem,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
				<div className="max-w-md">
					<h3 className="font-garamond !normal-case !text-2xl !leading-tight text-brand-black dark:text-brand-pearl">{copy.title}</h3>
					<p className="mt-3 font-lato text-base leading-7 text-brand-black/80 dark:text-brand-pearl/80">{copy.intro}</p>
					{configState === "loading" && <p role="status" className="mt-5 text-sm text-muted">{copy.loading}</p>}
					{isUnavailable && <p role="status" className="mt-5 border border-line bg-surface-2 p-4 text-sm leading-6 text-brand-black dark:text-brand-pearl">{config?.preview ? copy.preview : copy.notAvailable}</p>}
					{campaignClosed && <p role="status" className="mt-5 border border-line bg-surface-2 p-4 text-sm leading-6 text-brand-black dark:text-brand-pearl">{copy.campaignClosed}</p>}
					{status && <p role={currentDonationReturn?.kind === "error" ? "alert" : "status"} aria-live={currentDonationReturn?.kind === "error" ? "assertive" : "polite"} className="mt-5 border border-[color:var(--donation-wine-text)]/50 bg-surface-2 p-4 text-sm leading-6 text-brand-black dark:text-brand-pearl">{status}</p>}
					{(currentDonationReturn?.kind === "pending" || currentDonationReturn?.kind === "error") && returnResult === "success" && returnSessionId && (
						<button type="button" onClick={() => {
							setDonationReturn({ kind: "checking" });
							void fetchDonationStatus(returnSessionId).then(applyDonationStatus).catch(markDonationStatusError);
						}} className="mt-3 inline-flex min-h-11 items-center border border-[color:var(--donation-wine-text)] px-4 py-2 font-lato text-sm font-bold text-[color:var(--donation-wine-text)] transition-colors hover:bg-[var(--donation-wine)] hover:text-brand-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--donation-wine-text)]">
							{copy.recheck}
						</button>
					)}
					{config?.portalUrl && (
						<a className="mt-5 inline-flex font-lato text-sm font-bold text-[color:var(--donation-wine-text)] underline underline-offset-4" href={config.portalUrl}>
							{copy.portal}
						</a>
					)}
				</div>

				{showForm && (
					<form aria-label={copy.title} onSubmit={submitDonation} className="min-w-0 bg-surface-2 p-5 sm:p-7">
						<fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
							<legend className="sr-only">{copy.title}</legend>
							<div>
								<fieldset className="min-w-0">
									<legend className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--donation-wine-text)]">{copy.purposeLabel}</legend>
									<div className="mt-3 grid gap-2 sm:grid-cols-2">
										{!campaignClosed && (
										<button type="button" aria-pressed={purpose === "manto"} onClick={() => changePurpose("manto")} className={`min-h-12 border px-3 py-2 text-left font-lato text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--donation-wine-text)] ${purpose === "manto" ? "border-[color:var(--donation-wine-text)] bg-[var(--donation-wine)] text-brand-pearl" : "border-line-strong bg-surface text-brand-black hover:border-[color:var(--donation-wine-text)] dark:bg-surface-2 dark:text-brand-pearl"}`}>
											{copy.purposeManto}
										</button>
									)}
									<button type="button" aria-pressed={purpose === "general"} onClick={() => changePurpose("general")} className={`min-h-12 border px-3 py-2 text-left font-lato text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--donation-wine-text)] ${purpose === "general" ? "border-[color:var(--donation-wine-text)] bg-[var(--donation-wine)] text-brand-pearl" : "border-line-strong bg-surface text-brand-black hover:border-[color:var(--donation-wine-text)] dark:bg-surface-2 dark:text-brand-pearl"}`}>
										{copy.purposeGeneral}
									</button>
									</div>
								</fieldset>
								<p className="mt-2 text-sm leading-6 text-muted">{purpose === "manto" ? copy.mantoNote : copy.generalNote}</p>
							</div>

							{purpose === "general" ? (
								<fieldset className="min-w-0">
									<legend className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--donation-wine-text)]">{copy.frequencyLabel}</legend>
									<div className="mt-3 flex flex-wrap gap-2">
										{frequencyChoices.map((choice) => (
											<button key={choice.value} type="button" aria-pressed={frequency === choice.value} onClick={() => changeFrequency(choice.value)} className={`min-h-11 border px-4 py-2 font-lato text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--donation-wine-text)] ${frequency === choice.value ? "border-[color:var(--donation-wine-text)] bg-[var(--donation-wine)] text-brand-pearl" : "border-line-strong bg-surface text-brand-black hover:border-[color:var(--donation-wine-text)] dark:bg-surface-2 dark:text-brand-pearl"}`}>
												{choice.label}
											</button>
										))}
									</div>
								</fieldset>
							) : null}

							<fieldset className="min-w-0">
								<legend className="font-lato text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--donation-wine-text)]">{copy.amountLabel}</legend>
								<div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
									{prices.map((amount) => {
										const isSuggested = purpose === "manto" && amount === mantleSuggestedAmount;
										return (
											<label key={amount} className={`${optionClass} ${!customSelected && presetAmount === amount ? "border-[color:var(--donation-wine-text)] bg-surface-2 text-[color:var(--donation-wine-text)]" : ""}`}>
												<input className="sr-only" type="radio" name="donation-amount" value={amount} checked={!customSelected && presetAmount === amount} onChange={() => { invalidateAttempt(); setCustomSelected(false); setPresetAmount(amount); }} />
												<span>{formatAmount(amount, locale)}</span>
												{isSuggested && <span className="text-[0.65rem] font-normal uppercase tracking-wide">{copy.suggested}</span>}
											</label>
										);
									})}
									<label className={`${optionClass} ${customSelected ? "border-[color:var(--donation-wine-text)] bg-surface-2 text-[color:var(--donation-wine-text)]" : ""}`}>
										<input className="sr-only" type="radio" name="donation-amount" value="custom" checked={customSelected} onChange={() => { invalidateAttempt(); setCustomSelected(true); }} />
										<span>{copy.custom}</span>
									</label>
								</div>
								{customSelected && (
									<div className="mt-4 max-w-xs">
										<label htmlFor="donation-custom-amount" className="mb-2 block font-lato text-sm font-bold text-brand-black dark:text-brand-pearl">{customLabel}</label>
										<div className="relative">
										<input id="donation-custom-amount" type="text" inputMode="decimal" pattern="[0-9]+([.,][0-9]{1,2})?" autoComplete="off" required value={customAmount} onChange={(event) => { invalidateAttempt(); setCustomAmount(event.currentTarget.value); }} aria-invalid={customAmount.length > 0 && !amountIsValid} aria-describedby={customAmount.length > 0 && !amountIsValid ? "donation-custom-hint donation-custom-error" : "donation-custom-hint"} className={`${textFieldClass} pr-10`} />
											<span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-lato text-sm text-muted">€</span>
										</div>
										<p id="donation-custom-hint" className="mt-2 text-xs leading-5 text-muted">{copy.customHint}</p>
										{customAmount.length > 0 && !amountIsValid && <p id="donation-custom-error" role="alert" className="mt-2 text-sm font-bold text-[color:var(--donation-wine-text)]">{copy.customInvalid}</p>}
									</div>
								)}
							</fieldset>
							{chargeSummary && amountIsValid && <p className="border-t border-line pt-4 font-lato text-base font-bold leading-7 text-brand-black dark:text-brand-pearl" aria-live="polite">{chargeSummary}</p>}

							{config?.enabled && <div className="border-t border-line pt-5">
								<label className="flex cursor-pointer items-start gap-3 font-lato text-sm leading-6 text-brand-black dark:text-brand-pearl">
									<input type="checkbox" checked={certificateOptIn} onChange={(event) => { invalidateAttempt(); setCertificateOptIn(event.currentTarget.checked); }} className="mt-1 size-4 shrink-0" />
									<span>{copy.donorOptIn}</span>
								</label>
								<p className="mt-2 pl-7 text-xs leading-5 text-muted">{copy.donorInfo}</p>
								{certificateOptIn && (
									<fieldset className="mt-5 grid gap-4 sm:grid-cols-2">
										<legend className="sr-only">{copy.donorDetails}</legend>
										<div className="sm:col-span-2">
											<label htmlFor="donation-fiscal-name" className="mb-2 block font-lato text-sm font-bold text-brand-black dark:text-brand-pearl">{copy.fiscalName}</label>
												<input id="donation-fiscal-name" name="fiscalName" autoComplete="name" required minLength={2} maxLength={150} pattern={".*\\S.*"} value={fiscalName} onChange={(event) => { invalidateAttempt(); setFiscalName(event.currentTarget.value); }} className={textFieldClass} />
										</div>
										<div>
											<label htmlFor="donation-tax-id" className="mb-2 block font-lato text-sm font-bold text-brand-black dark:text-brand-pearl">{copy.taxId}</label>
												<input id="donation-tax-id" name="taxId" autoComplete="off" required minLength={4} maxLength={32} pattern={".*\\S.*"} value={taxId} onChange={(event) => { invalidateAttempt(); setTaxId(event.currentTarget.value); }} className={textFieldClass} />
										</div>
										<div>
											<label htmlFor="donation-email" className="mb-2 block font-lato text-sm font-bold text-brand-black dark:text-brand-pearl">{copy.email}</label>
											<input id="donation-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => { invalidateAttempt(); setEmail(event.currentTarget.value); }} className={textFieldClass} />
										</div>
											<div className="sm:col-span-2">
												<label htmlFor="donation-fiscal-address" className="mb-2 block font-lato text-sm font-bold text-brand-black dark:text-brand-pearl">{copy.fiscalAddress}</label>
												<input id="donation-fiscal-address" name="fiscalAddress" autoComplete="street-address" required minLength={5} maxLength={250} value={fiscalAddress} onChange={(event) => { invalidateAttempt(); setFiscalAddress(event.currentTarget.value); }} className={textFieldClass} />
											</div>
									</fieldset>
								)}
							</div>}

							{checkoutError && <p role="alert" className="border border-[color:var(--donation-wine-text)]/50 bg-surface p-4 text-sm leading-6 text-brand-black dark:text-brand-pearl">{copy.checkoutError}</p>}
							<button type="submit" disabled={!canSubmit} className="inline-flex min-h-12 w-full items-center justify-center bg-[var(--donation-wine)] px-5 py-3 font-lato text-sm font-bold text-brand-pearl transition-colors hover:bg-[#7c171a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--donation-wine-text)] disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-brand-black/80 dark:disabled:bg-line-strong dark:disabled:text-brand-pearl">
								{isSubmitting ? copy.working : copy.continue}
							</button>
						</fieldset>
					</form>
				)}
			</div>
		</div>
	);
}
