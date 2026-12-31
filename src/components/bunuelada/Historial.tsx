import { useState } from "preact/hooks";
import { euros, horaDe, producto, type VentaRegistrada } from "@/lib/bunuelada/nucleo";
import type { Envio } from "./cliente";

interface Props {
	ventas: (Omit<VentaRegistrada, "puesto"> & { puesto?: string; envio?: Envio })[];
	conPuesto: boolean;
	/** Solo el responsable puede anular. */
	operar?: (cuerpo: object) => Promise<string>;
}

export function Historial({ ventas, conPuesto, operar }: Props) {
	const [error, setError] = useState("");
	const anular = async (v: Props["ventas"][number]) => {
		const pregunta = v.anulada ? `¿Recuperar la venta de ${euros(v.total)}?` : `¿Anular la venta de ${euros(v.total)} de las ${horaDe(v.creada)}?`;
		if (confirm(pregunta)) setError(await operar!({ accion: "anular", id: v.id, anulada: !v.anulada }));
	};
	if (!ventas.length) return <p class="vacio-texto">No hay ventas en esta jornada.</p>;
	return (
		<>
			{error && <p class="error" role="alert">{error}</p>}
			<ul class="historial">
				{[...ventas].sort((a, b) => b.creada - a.creada).map((v) => (
					<li key={v.id} class={v.anulada ? "anulada" : ""}>
						<time dateTime={new Date(v.creada).toISOString()}>{horaDe(v.creada)}</time>
						<div>
							<p>{v.lineas.map((l) => `${l.n} × ${producto(l.id)?.nombre ?? l.id}`).join(", ")}</p>
							<small>
								{[
									conPuesto && v.puesto,
									v.pago === "tarjeta" ? "Tarjeta" : `Efectivo, pagado ${euros(v.entregado)}, cambio ${euros(v.cambio)}`,
									v.bote > 0 && `Bote ${euros(v.bote)}`,
									v.anulada && "Anulada",
									v.envio === "pendiente" && "Sin enviar",
									v.envio === "rechazada" && "El servidor no la ha aceptado: avisa al responsable",
								].filter(Boolean).join(" · ")}
							</small>
						</div>
						<b class="historial-total">{euros(v.total)}</b>
						{operar && (
							<button type="button" class="boton-texto" onClick={() => anular(v)}>{v.anulada ? "Recuperar" : "Anular"}</button>
						)}
					</li>
				))}
			</ul>
		</>
	);
}
