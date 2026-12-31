import PageShell from "@/components/layout/PageShell";
import { cx } from "@/lib/cx";
import CrucesCaja from "./CrucesCaja";
import s from "./cruces.module.css";

const prices = [1, 1.5, 2, 2.5, 3, 4, 5, 8];

export const crucesMeta = {
	title: "Calculadora de Tickets - Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores Motril",
	description: "Herramienta interna para el cálculo de venta de tickets.",
	keywords: "cruces calculadora tickets venta cofradía sepulcro dolores motril",
};

export default function CrucesPage() {
	return (
		<PageShell locale="es" header>
			<main id="contenido" className={s.cruces}>
				<header className="surface-dark bg-brand-black px-5 pb-6 pt-24 text-brand-pearl">
					<h1 className="mx-auto max-w-5xl font-garamond !normal-case !text-4xl sm:!text-5xl">Calculadora de tickets</h1>
				</header>
				<div className="mx-auto grid max-w-5xl items-start gap-8 px-5 py-7 md:grid-cols-[1.4fr_1fr]">
					<ul className="grid grid-cols-2 gap-x-4 sm:gap-x-8">
						{prices.map(price => (
							<li key={price} className="border-t border-line py-3">
								<p className="mb-2 font-garamond text-2xl">{price.toLocaleString("es-ES")} €</p>
								<div className="flex items-center justify-between gap-1">
									<button type="button" className={cx("btn-qty", s.btnQty, "minus")} data-price={price} aria-label={`Quitar un ticket de ${price.toLocaleString("es-ES")} euros`}>−</button>
									<input type="number" id={`qty-${price}`} aria-label={`Cantidad de tickets de ${price.toLocaleString("es-ES")} euros`} defaultValue="0" readOnly className="w-9 bg-transparent text-center font-bold tabular-nums" />
									<button type="button" className={cx("btn-qty", s.btnQty, "plus")} data-price={price} aria-label={`Añadir un ticket de ${price.toLocaleString("es-ES")} euros`}>+</button>
								</div>
							</li>
						))}
					</ul>
					<section className="surface-dark border-t-2 border-brand-accent bg-brand-black p-5 text-brand-pearl sm:p-7 md:sticky md:top-24">
						<h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent">Venta actual</h2>
						<p id="current-total" aria-live="polite" className="my-3 font-garamond text-5xl tabular-nums">0,00 €</p>
						<div className="flex flex-wrap gap-2">
							<button id="btn-calculate" className="min-h-11 flex-1 bg-brand-red px-4 font-bold text-white hover:bg-[#832025]">Cobrar venta</button>
							<button id="btn-reset-form" className="min-h-11 border border-brand-pearl/60 px-3 hover:bg-brand-pearl/10">Vaciar</button>
						</div>
						<div className="mt-6 border-t border-brand-pearl/30 pt-4">
							<h2 className="text-sm font-bold">Acumulado hoy</h2>
							<p id="daily-total" aria-live="polite" className="font-garamond text-3xl tabular-nums">0,00 €</p>
							<p id="date-display" className="mt-2 text-sm text-brand-pearl/80"></p>
						</div>
					</section>
				</div>
			</main>
			<CrucesCaja />
		</PageShell>
	);
}
