import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { euros, lineasDe, producto, PRODUCTOS, totalDe, type Pedido } from "@/lib/bunuelada/nucleo";
import { Cobro } from "./Cobro";
import { Dialogo } from "./Dialogo";
import { guardarPedido, leerPedido } from "./cliente";

function Lineas({ pedido, cambiar }: { pedido: Pedido; cambiar: (id: string, d: number) => void }) {
	const lineas = lineasDe(pedido);
	if (!lineas.length) return <p class="vacio-texto">Toca un producto para añadirlo.</p>;
	return (
		<ul class="lineas">
			{lineas.map((l) => {
				const nombre = producto(l.id)!.nombre;
				return (
					<li key={l.id}>
						<span class="linea-nombre">
							{nombre}
							<small>{euros(l.n * l.precio)}</small>
						</span>
						<span class="contador">
							<button type="button" onClick={() => cambiar(l.id, -1)} aria-label={`Quitar ${nombre}`}>−</button>
							<b>{l.n}</b>
							<button type="button" onClick={() => cambiar(l.id, 1)} aria-label={`Añadir ${nombre}`}>+</button>
						</span>
					</li>
				);
			})}
		</ul>
	);
}

export function VentaVista({ cerrada }: { cerrada: ComponentChildren }) {
	const [pedido, setPedido] = useState(leerPedido);
	const [cobrando, setCobrando] = useState(false);
	const [viendo, setViendo] = useState(false);

	const poner = (p: Pedido) => {
		setPedido(p);
		guardarPedido(p);
	};
	const cambiar = (id: string, d: number) => {
		const n = Math.min(999, Math.max(0, (pedido[id] ?? 0) + d));
		poner({ ...pedido, [id]: n });
	};
	const lineas = lineasDe(pedido);
	const total = totalDe(lineas);
	const articulos = lineas.reduce((s, l) => s + l.n, 0);
	const vaciar = (
		<button type="button" class="boton-texto" disabled={!articulos} onClick={() => poner({})}>
			Vaciar
		</button>
	);
	const cobrar = (
		<button type="button" class="boton-principal boton-cobrar" disabled={!total} onClick={() => { setViendo(false); setCobrando(true); }}>
			<span>Cobrar</span>
			<span>{euros(total)}</span>
		</button>
	);

	// Si el cierre llega a mitad de un cobro, se deja terminar: el cliente ya puede haber pagado.
	if (cerrada && !cobrando) return <>{cerrada}</>;

	return (
		<div class="venta">
			<h1 class="oculto">Venta</h1>
			<div class="productos">
				{(["Buñuelos", "Bebidas"] as const).map((grupo) => (
					<section key={grupo}>
						<h2>{grupo}</h2>
						<div class={`rejilla ${grupo === "Buñuelos" ? "rejilla-2" : ""}`}>
							{PRODUCTOS.filter((p) => p.grupo === grupo).map((p) => {
								const n = pedido[p.id] ?? 0;
								return (
									<button type="button" key={p.id} class={n ? "producto elegido" : "producto"} onClick={() => cambiar(p.id, 1)} aria-label={`Añadir ${p.nombre}, ${euros(p.precio)}${n ? `. Llevas ${n}` : ""}`}>
										<span class="producto-nombre">
											{p.nombre}
											{p.detalle && <small>{p.detalle}</small>}
										</span>
										<span class="producto-precio">{euros(p.precio)}</span>
										<span class="producto-cantidad">{n || "+"}</span>
									</button>
								);
							})}
						</div>
					</section>
				))}
			</div>

			<aside class="pedido" aria-label="Pedido">
				<header>
					<h2>Pedido</h2>
					{vaciar}
				</header>
				<Lineas pedido={pedido} cambiar={cambiar} />
				{cobrar}
			</aside>

			<div class="barra">
				<button type="button" class="barra-pedido" disabled={!articulos} onClick={() => setViendo(true)}>
					<b>{articulos}</b> {articulos === 1 ? "artículo" : "artículos"}
					<small>Ver pedido</small>
				</button>
				{cobrar}
			</div>

			{viendo && (
				<Dialogo titulo="Pedido" alCerrar={() => setViendo(false)}>
					<Lineas pedido={pedido} cambiar={cambiar} />
					<div class="dialogo-pie">
						{vaciar}
						{cobrar}
					</div>
				</Dialogo>
			)}
			{cobrando && <Cobro pedido={pedido} alCobrar={() => poner({})} alCerrar={() => setCobrando(false)} />}
		</div>
	);
}
