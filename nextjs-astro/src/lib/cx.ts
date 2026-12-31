/**
 * Equivalente de `class:list` de Astro: acepta strings, arrays, objetos { clase: condición } y valores falsy.
 * cx("a", cond && "b", { c: true, d: false }, ["e", undefined]) -> "a b c e"
 */
export type ClassValue =
	| string
	| number
	| false
	| null
	| undefined
	| ClassValue[]
	| { [className: string]: unknown };

export function cx(...values: ClassValue[]): string {
	const out: string[] = [];
	const walk = (value: ClassValue): void => {
		if (!value && value !== 0) return;
		if (typeof value === "string" || typeof value === "number") {
			out.push(String(value));
		} else if (Array.isArray(value)) {
			value.forEach(walk);
		} else if (typeof value === "object") {
			for (const [key, enabled] of Object.entries(value)) if (enabled) out.push(key);
		}
	};
	values.forEach(walk);
	// Como class:list, elimina duplicados conservando el orden.
	return [...new Set(out.flatMap((entry) => entry.split(/\s+/).filter(Boolean)))].join(" ");
}
