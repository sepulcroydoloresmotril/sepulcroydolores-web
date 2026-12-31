import { Children, Fragment, cloneElement, createElement, isValidElement, type ReactElement, type ReactNode } from "react";
import type { NavLink } from "@/data/navigation";

/**
 * Equivalente de la pasada de ContentPage.astro sobre el HTML renderizado: localiza los <h2>, les da id
 * (si no lo tienen) y construye el menú lateral con ellos.
 *
 * En React no hay HTML renderizado, así que se recorre el árbol de elementos: los componentes de función
 * síncronos (los de este proyecto son puros y sin hooks) se expanden llamándolos, y los demás se dejan
 * tal cual (componentes cliente, asíncronos o que lancen). Los <h2> dentro de ellos no entran en el menú.
 */

const escapeHtml = (text: string) =>
	text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const slug = (text: string) =>
	text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "apartado";

function textOf(node: ReactNode): string {
	if (node == null || typeof node === "boolean") return "";
	if (typeof node === "string" || typeof node === "number") return String(node);
	if (Array.isArray(node)) return node.map(textOf).join("");
	if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children);
	return "";
}


/** true si el tipo es un componente de función del servidor que se puede llamar (no clase ni referencia cliente). */
function isCallable(type: unknown): type is (props: unknown) => unknown {
	if (typeof type !== "function") return false;
	try {
		if ((type as { $$typeof?: unknown }).$$typeof === Symbol.for("react.client.reference")) return false;
		return !(type as { prototype?: { isReactComponent?: unknown } }).prototype?.isReactComponent;
	} catch {
		// Las referencias cliente lanzan al leer sus propiedades en el servidor.
		return false;
	}
}

export function withAutoToc(body: ReactNode): { body: ReactNode; toc: NavLink[] } {
	const used = new Set<string>();
	const toc: NavLink[] = [];

	const walk = (node: ReactNode): ReactNode => {
		if (Array.isArray(node)) return node.map(walk);
		if (!isValidElement(node)) return node;
		const element = node as ReactElement<{ children?: ReactNode; id?: string }>;
		const { type, props } = element;

		if (typeof type === "function") {
			if (!isCallable(type)) return element;
			let rendered: unknown;
			try {
				rendered = type(props);
			} catch {
				return element;
			}
			if (rendered instanceof Promise) return element;
			const expanded = walk(rendered as ReactNode);
			return element.key !== null ? <Fragment key={element.key}>{expanded}</Fragment> : expanded;
		}

		if (type === "h2") {
			const raw = textOf(props.children).replace(/\s+/g, " ").trim();
			if (raw) {
				const text = escapeHtml(raw);
				let id = props.id;
				if (!id) {
					id = slug(text);
					while (used.has(id)) id += "-2";
				}
				used.add(id);
				toc.push({ label: raw, href: `#${id}` });
				return props.id ? element : cloneElement(element, { id });
			}
			return element;
		}

		if (props.children === undefined) return element;
		const children = Children.map(props.children, (child) => walk(child));
		return cloneElement(element, undefined, children);
	};

	const result = walk(body);
	return { body: result, toc };
}

/**
 * Astro escribe el <script> del visor de fotos (PhotoViewer) justo antes del bloque de .page-body que
 * contiene el primer visor. Ese <script> cuenta como hermano para `space-y-14` (selector de Tailwind 3
 * `> * ~ *`), así que, si ese bloque es el primero, recibe también el margen superior.
 * Aquí se pone un <template> (invisible y sin [hidden]) en el mismo sitio para reproducirlo.
 */
function containsType(node: ReactNode, target: (type: unknown) => boolean, depth = 0): boolean {
	if (depth > 40 || node == null || typeof node !== "object") return false;
	if (Array.isArray(node)) return node.some((child) => containsType(child, target, depth + 1));
	if (!isValidElement(node)) return false;
	const { type, props } = node as ReactElement<{ children?: ReactNode }>;
	if (target(type)) return true;
	if (isCallable(type)) {
		let rendered: unknown;
		try {
			rendered = type(props);
		} catch {
			rendered = undefined;
		}
		if (!(rendered instanceof Promise) && containsType(rendered as ReactNode, target, depth + 1)) return true;
	}
	return containsType(props.children, target, depth + 1);
}

/**
 * Astro escribe el <script> al principio del "trozo" del slot que lo contiene: el contenido estático de
 * la página es un trozo y cada elemento de una expresión `{lista.map(...)}` es otro. En React, una lista
 * estática de hijos es un array y un `.map()` es un array anidado dentro de ella.
 */
function slot(list: ReactNode[], target: (type: unknown) => boolean, nested = false): ReactNode[] | null {
	const index = list.findIndex((item) => containsType(item, target));
	if (index < 0) return null;
	const item = list[index];
	// Una lista (`.map()`) de fragmentos se recorre por dentro: cada fragmento es un trozo propio.
	// Si la lista es de elementos sueltos, el script sale al principio.
	const isFragment = (node: ReactNode) => isValidElement(node) && node.type === Fragment;
	if (Array.isArray(item) && item.some(isFragment)) {
		const inner = slot(item, target, true) ?? item;
		return [...list.slice(0, index), inner, ...list.slice(index + 1)];
	}
	// Astro trata cada fragmento (`<>…</>`) de una lista como trozo propio: el script va justo antes de él.
	// Con elementos sueltos (estáticos o de una lista) va al principio de la lista.
	const at = nested && isFragment(item) ? index : 0;
	return [...list.slice(0, at), <template key="astro-script-slot" />, ...list.slice(at)];
}

/** Lista estática como hijos posicionales (sin claves), igual que en el JSX original. */
const asStatic = (list: ReactNode[]) => createElement(Fragment, null, ...list);

export function withScriptSlot(body: ReactNode, target: (type: unknown) => boolean): ReactNode {
	// La vista ya coloca el hueco del script por su cuenta.
	if (containsType(body, (type) => type === "template")) return body;
	let list: ReactNode[];
	if (Array.isArray(body)) list = body;
	else if (isValidElement(body) && body.type === Fragment) {
		const inner = (body.props as { children?: ReactNode }).children;
		list = Array.isArray(inner) ? inner : [inner];
	} else list = [body];
	const result = slot(list, target);
	if (!result) return body;
	// La plantilla de la cabecera de la lista lleva clave; el resto se pasa como hijos estáticos.
	return asStatic(result);
}
