import { useState } from "preact/hooks";
import { desglose, euros, leerImporte, lineasDe, totalDe, type Pago, type Pedido, type Venta } from "@/lib/bunuelada/nucleo";
import { Dialogo } from "./Dialogo";
import { dispositivo, nuevoId, registrarVenta } from "./cliente";

const BILLETES = [500, 1000, 2000, 5000];
const TECLAS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "borrar"];

interface Props {
	pedido: Pedido;
	alCobrar: () => void;
	alCerrar: () => void;
}

export function Cobro({ pedido, alCobrar, alCerrar }: Props) {
	const [lineas] = useState(() => lineasDe(pedido));
	const total = totalDe(lineas);
	const [pago, setPago] = useState<Pago>("efectivo");
	const [texto, setTexto] = useState("");
	// Qué puso el importe: los billetes se suman entre sí; una tecla o "Exacto" empiezan de nuevo.
	const [origen, setOrigen] = useState<"teclas" | "billetes" | "exacto">("teclas");
	const [hecha, setHecha] = useState<Venta | null>(null);
	const [error, setError] = useState("");

	const entregado = pago === "tarjeta" ? total : (leerImporte(texto) ?? 0);
	const cambio = entregado - total;

	// "todo" sigue al cambio aunque luego se corrija el importe pagado; si no, vale lo escrito.
	const [bote, setBote] = useState<{ todo: boolean; texto: string }>({ todo: false, texto: "" });
	const enBote = bote.todo ? Math.max(0, cambio) : bote.texto.trim() ? leerImporte(bote.texto) : 0;
	const boteMal = enBote === null ? "Escribe el bote como 1 o 1,50" : pago === "efectivo" && enBote > Math.max(0, cambio) ? "El bote supera el cambio" : "";
	const devolver = boteMal ? Math.max(0, cambio) : pago === "tarjeta" ? 0 : cambio - (enBote ?? 0);

	const poner = (centimos: number, de: "billetes" | "exacto") => {
		setTexto((centimos / 100).toFixed(2).replace(".", ","));
		setOrigen(de);
	};
	const tecla = (t: string) => {
		const base = origen === "teclas" ? texto : "";
		const siguiente = t === "borrar" ? base.slice(0, -1) : t === "," && !base ? "0," : base === "0" && t !== "," ? t : base + t;
		if (siguiente === "" || leerImporte(siguiente) !== null) setTexto(siguiente);
		setOrigen("teclas");
	};

	const registrar = () => {
		const aBote = enBote ?? 0;
		const venta: Venta = { id: nuevoId(), dispositivo: dispositivo(), creada: Date.now(), lineas, total, pago, entregado: pago === "tarjeta" ? total + aBote : entregado, cambio: devolver, bote: aBote };
		try {
			registrarVenta(venta);
		} catch {
			setError("El dispositivo no tiene espacio para guardar la venta. No está registrada.");
			return;
		}
		setHecha(venta);
		alCobrar();
	};

	if (hecha) {
		return (
			<Dialogo titulo="Venta registrada" clase="dialogo-cobro" alCerrar={alCerrar}>
				<div class="hecha">
					<p class="hecha-rotulo">{hecha.cambio > 0 ? "Devuelve" : "Sin cambio"}</p>
					<p class="hecha-importe">{euros(hecha.cambio)}</p>
					{hecha.cambio > 0 && (
						<ul class="piezas">
							{desglose(hecha.cambio).map(({ valor, n }) => (
								<li key={valor} class={valor >= 500 ? "pieza billete" : "pieza"}>
									{n > 1 && <b>{n} × </b>}
									{valor >= 100 ? `${valor / 100} €` : `${valor} cént.`}
								</li>
							))}
						</ul>
					)}
					<p class="hecha-resumen">
						Cobrado {euros(hecha.total)} {hecha.pago === "tarjeta" ? "con tarjeta" : `en efectivo · Pagado ${euros(hecha.entregado)}`}{hecha.bote > 0 && ` · Bote ${euros(hecha.bote)}`}
					</p>
					<button type="button" class="boton-principal" onClick={alCerrar} autofocus>
						Nueva venta
					</button>
				</div>
			</Dialogo>
		);
	}

	return (
		<Dialogo titulo="Cobro" clase="dialogo-cobro" alCerrar={alCerrar}>
			<div class="cobro">
				<div class="cobro-cuentas">
					<div class="segmentos" role="group" aria-label="Forma de pago">
						{(["efectivo", "tarjeta"] as const).map((p) => (
							<button type="button" key={p} aria-pressed={pago === p} onClick={() => { setPago(p); setBote({ todo: false, texto: "" }); }}>
								{p === "efectivo" ? "Efectivo" : "Tarjeta"}
							</button>
						))}
					</div>
					<dl class="cuentas">
						<div>
							<dt>Importe a cobrar</dt>
							<dd>{euros(total)}</dd>
						</div>
						{pago === "efectivo" && (
							<>
								<div>
									<dt>Importe pagado</dt>
									<dd class={texto ? "" : "vacio"}>{texto || "0,00"} €</dd>
								</div>
								<div class={cambio < 0 ? "cambio falta" : "cambio"} aria-live="polite">
									<dt>{cambio < 0 && texto ? "Falta" : "Cambio"}</dt>
									<dd>{euros(texto ? Math.abs(devolver) : 0)}</dd>
								</div>
							</>
						)}
					</dl>
					<div class="bote">
						<label>
							Bote
							<input
								inputMode="decimal"
								placeholder="0,00"
								value={bote.todo ? (Math.max(0, cambio) / 100).toFixed(2).replace(".", ",") : bote.texto}
								onInput={(e) => setBote({ todo: false, texto: e.currentTarget.value })}
							/>
						</label>
						{pago === "efectivo" && (
							<button type="button" class="boton-secundario" aria-pressed={bote.todo} disabled={cambio <= 0 && !bote.todo} onClick={() => setBote({ todo: !bote.todo, texto: "" })}>
								Todo el cambio
							</button>
						)}
					</div>
				</div>
				{pago === "efectivo" ? (
					<div class="cobro-teclas">
						<div class="billetes">
							<button type="button" onClick={() => poner(total, "exacto")}>Exacto</button>
							{BILLETES.map((b) => (
								<button type="button" key={b} onClick={() => poner((origen === "billetes" ? entregado : 0) + b, "billetes")} aria-label={`Añadir billete de ${b / 100} euros`}>
									{b / 100} €
								</button>
							))}
						</div>
						<p class="nota">Los billetes se suman: dos toques en 5 € son 10 €.</p>
						<div class="teclado">
							{TECLAS.map((t) => (
								<button type="button" key={t} onClick={() => tecla(t)} aria-label={t === "borrar" ? "Borrar" : t === "," ? "Coma" : t}>
									{t === "borrar" ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9l-6-7ZM12.5 9.5l5 5M17.5 9.5l-5 5" /></svg> : t}
								</button>
							))}
						</div>
					</div>
				) : (
					<p class="cobro-tarjeta">Cobra {euros(total + (enBote ?? 0))} en el datáfono{enBote ? `, ${euros(enBote)} son para el bote` : ""}. Registra la venta cuando el pago esté aceptado.</p>
				)}
				<div class="cobro-pie">
					{error && <p class="error" role="alert">{error}</p>}
					<button type="button" class="boton-principal" disabled={entregado < total || Boolean(boteMal)} onClick={registrar}>
						{boteMal && (pago === "tarjeta" || (texto && cambio >= 0)) ? boteMal : pago === "tarjeta" ? "Pago aceptado, registrar" : !texto ? "Indica el importe pagado" : cambio < 0 ? `Faltan ${euros(-cambio)}` : "Registrar venta"}
					</button>
				</div>
			</div>
		</Dialogo>
	);
}
