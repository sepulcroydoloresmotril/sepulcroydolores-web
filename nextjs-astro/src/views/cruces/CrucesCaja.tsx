"use client";

import { useEffect } from "react";

const PRICES: number[] = [1, 1.5, 2, 2.5, 3, 4, 5, 8];

/** Caja de las cruces: script de src/pages/cruces/index.astro (sin marcado propio). */
export default function CrucesCaja() {
	useEffect(() => {
		const currentTotalEl = document.getElementById("current-total") as HTMLElement | null;
		const dailyTotalEl = document.getElementById("daily-total") as HTMLElement;
		const dateDisplay = document.getElementById("date-display") as HTMLElement;
		const btnCalculate = document.getElementById("btn-calculate") as HTMLButtonElement;
		const btnReset = document.getElementById("btn-reset-form") as HTMLButtonElement;
		if (!currentTotalEl) return;

		const formatMoney = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: 2 }) + " €";
		const getTodayKey = () => new Date().toLocaleDateString("es-ES");

		let dailyAccumulated = 0;
		let timer: ReturnType<typeof setTimeout> | undefined;

		function init() {
			const today = getTodayKey();
			const savedDate = localStorage.getItem("ticket_date");
			const savedTotal = localStorage.getItem("ticket_daily_total");

			if (savedDate !== today) {
				localStorage.setItem("ticket_date", today);
				localStorage.setItem("ticket_daily_total", "0");
				dailyAccumulated = 0;
			} else {
				dailyAccumulated = parseFloat(savedTotal || "0");
			}

			dateDisplay.textContent = `Sesión iniciada el ${today}`;
			dailyTotalEl.textContent = formatMoney(dailyAccumulated);
		}

		function updateCurrentTotal() {
			let total = 0;
			PRICES.forEach(p => {
				const qty = parseInt((document.getElementById(`qty-${p}`) as HTMLInputElement).value);
				total += p * qty;
			});
			currentTotalEl!.textContent = formatMoney(total);
		}

		const onQty = (e: Event) => {
			const target = e.currentTarget as HTMLButtonElement;
			const price = target.dataset.price;
			const input = document.getElementById(`qty-${price}`) as HTMLInputElement;
			let val = parseInt(input.value);

			if (target.classList.contains("plus")) {
				val++;
			} else if (val > 0) {
				val--;
			}

			input.value = val.toString();
			updateCurrentTotal();
		};
		const qtyButtons = document.querySelectorAll(".btn-qty");
		qtyButtons.forEach(btn => btn.addEventListener("click", onQty));

		const onCalculate = () => {
			let currentTotal = 0;
			PRICES.forEach(p => {
				const input = document.getElementById(`qty-${p}`) as HTMLInputElement;
				currentTotal += p * parseInt(input.value);
				input.value = "0"; // Resetear inputs tras cobrar
			});

			if (currentTotal === 0) return;

			dailyAccumulated += currentTotal;
			localStorage.setItem("ticket_daily_total", dailyAccumulated.toString());

			dailyTotalEl.textContent = formatMoney(dailyAccumulated);
			currentTotalEl.textContent = formatMoney(0);

			btnCalculate.textContent = "¡Venta Guardada!";
			clearTimeout(timer);
			timer = setTimeout(() => btnCalculate.textContent = "Cobrar venta", 1500);
		};
		btnCalculate.addEventListener("click", onCalculate);

		const onReset = () => {
			PRICES.forEach(p => {
				(document.getElementById(`qty-${p}`) as HTMLInputElement).value = "0";
			});
			updateCurrentTotal();
		};
		btnReset.addEventListener("click", onReset);

		init();

		return () => {
			clearTimeout(timer);
			qtyButtons.forEach(btn => btn.removeEventListener("click", onQty));
			btnCalculate.removeEventListener("click", onCalculate);
			btnReset.removeEventListener("click", onReset);
		};
	}, []);
	return null;
}
