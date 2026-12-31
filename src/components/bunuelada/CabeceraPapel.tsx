/** Marca, título y fecha para el PDF. Solo se ve en papel, al empezar cada página. */
export function CabeceraPapel({ titulo, detalle, clase = "" }: { titulo: string; detalle: string; clase?: string }) {
	return (
		<div class={`cabecera-papel ${clase}`}>
			<img src="/img/bunuelada/escudo-oscuro.webp" alt="" width="42" height="42" />
			<p>SEPULCRO<br />DOLORES</p>
			<div>
				<b>{titulo}</b>
				<span>{detalle}</span>
			</div>
		</div>
	);
}
