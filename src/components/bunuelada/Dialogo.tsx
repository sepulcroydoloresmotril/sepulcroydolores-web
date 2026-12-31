import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";

interface Props {
	titulo: string;
	clase?: string;
	alCerrar?: () => void;
	children: ComponentChildren;
}

/** Ventana modal nativa. Sin `alCerrar` no se puede descartar. */
export function Dialogo({ titulo, clase = "", alCerrar, children }: Props) {
	const ref = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const d = ref.current!;
		d.showModal();
		return () => d.close();
	}, []);
	return (
		<dialog
			ref={ref}
			class={`dialogo ${clase}`}
			aria-label={titulo}
			onCancel={(e) => {
				e.preventDefault();
				alCerrar?.();
			}}
		>
			<header class="dialogo-cabecera">
				<h2>{titulo}</h2>
				{alCerrar && (
					<button type="button" class="boton-texto" onClick={alCerrar}>
						Cerrar
					</button>
				)}
			</header>
			{children}
		</dialog>
	);
}
