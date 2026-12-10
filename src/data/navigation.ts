import { localizedPath, getTranslations, type Locale } from "../lib/i18n";
import { isLxxvVisible } from "../lib/lxxv";
import { isHiddenPath } from "../lib/hiddenPages";
import type { Translations } from "../locales";

/** Clave de texto en `translations.nav.labels`. */
export type NavKey = keyof Translations["nav"]["labels"];

export interface NavNode {
	key: NavKey;
	/** Ruta española (la inglesa se obtiene con localizedPath). */
	href: string;
	/** Solo visible con SHOW_LXXV_ANIVERSARIO=true. */
	lxxv?: true;
	/** Clave alternativa para el primer enlace ("resumen") de la navegación de sección. */
	overviewKey?: NavKey;
	children?: NavNode[];
}

export interface NavLink {
	label: string;
	href: string;
	current?: boolean;
	/** Subapartados: el menú lateral muestra el apartado como grupo plegable (p. ej. años con sus meses). */
	children?: NavLink[];
}

export interface NavItem {
	key: NavKey;
	label: string;
	href: string;
	lxxv?: boolean;
	children: NavItem[];
}

/** Árbol completo de páginas (ESTRUCTURA_WEB §3 + aniversarios). */
export const navTree: NavNode[] = [
	{ key: "home", href: "/" },
	{
		key: "actualidad",
		href: "/actualidad",
		children: [
			{ key: "noticias", href: "/actualidad/noticias" },
			{ key: "agenda", href: "/actualidad/agenda" },
			{ key: "publicaciones", href: "/actualidad/publicaciones" },
			{ key: "galeria", href: "/actualidad/galeria" },
		],
	},
	{
		key: "cofradia",
		href: "/cofradia",
		children: [
			{
				key: "historia",
				href: "/cofradia/historia",
				children: [
					{ key: "historiaHerencia", href: "/cofradia/historia/herencia-devocional" },
					{ key: "historiaBelluga", href: "/cofradia/historia/cardenal-belluga" },
					{ key: "historiaFundacion", href: "/cofradia/historia/fundacion" },
					{ key: "historiaActualidad", href: "/cofradia/historia/actualidad" },
					{ key: "historiaCronologia", href: "/cofradia/historia/cronologia" },
					{
						key: "historiaAniversarios",
						href: "/cofradia/historia/aniversarios",
						children: [
							{
								key: "aniversarioYacente",
								href: "/cofradia/historia/aniversarios/lxxv-cristo-yacente",
								children: [
									{ key: "conferencias2024", href: "/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024" },
								],
							},
						],
					},
				],
			},
			{
				key: "sedeCanonica",
				href: "/cofradia/sede-canonica",
				children: [
					{ key: "sedeParroquia", href: "/cofradia/sede-canonica/parroquia" },
					{ key: "sedeAltarCapilla", href: "/cofradia/sede-canonica/altar-y-capilla" },
					{ key: "sedeCapillaDolores", href: "/cofradia/sede-canonica/antigua-capilla-dolores" },
					{ key: "sedeHorarios", href: "/cofradia/sede-canonica/horarios" },
				],
			},
			{
				key: "junta",
				href: "/cofradia/junta-de-gobierno",
				children: [{ key: "hermanosMayores", href: "/cofradia/junta-de-gobierno/hermanos-mayores" }],
			},
			{ key: "fines", href: "/cofradia/fines" },
			{ key: "titulosHonores", href: "/cofradia/titulos-y-honores" },
			{ key: "heraldica", href: "/cofradia/heraldica" },
			{ key: "grupoJoven", href: "/cofradia/grupo-joven" },
			{ key: "hazteHermano", href: "/cofradia/hazte-hermano" },
		],
	},
	{
		key: "titulares",
		href: "/titulares",
		children: [
			{ key: "santisimoSacramento", href: "/titulares/santisimo-sacramento" },
			{ key: "cristoYacente", href: "/titulares/cristo-yacente" },
			{ key: "virgenDolores", href: "/titulares/virgen-de-los-dolores" },
			{ key: "mariaCaridad", href: "/titulares/maria-santisima-de-la-caridad" },
		],
	},
	{
		key: "cultos",
		href: "/cultos",
		overviewKey: "cultosCalendario",
		children: [
			{ key: "tercerDomingo", href: "/cultos/tercer-domingo" },
			{ key: "cuaresma", href: "/cultos/cuaresma" },
			{ key: "stabatMater", href: "/cultos/stabat-mater" },
			{ key: "dolores15", href: "/cultos/dolores-15-septiembre" },
			{ key: "corpus", href: "/cultos/corpus-christi" },
		],
	},
	{
		key: "santoEntierro",
		href: "/santo-entierro",
		children: [
			{ key: "santoEntierroProcesion", href: "/santo-entierro/procesion-oficial" },
			{ key: "viernesSanto", href: "/santo-entierro/viernes-santo" },
			{ key: "carteles", href: "/santo-entierro/carteles" },
		],
	},
	{
		key: "patrimonio",
		href: "/patrimonio",
		children: [
			{
				key: "patrimonioArtistico",
				href: "/patrimonio/artistico",
				children: [
					{ key: "pasoSepulcro", href: "/patrimonio/artistico/paso-santo-sepulcro" },
					{ key: "pasoDolores", href: "/patrimonio/artistico/paso-virgen-de-los-dolores" },
					{ key: "retablos", href: "/patrimonio/artistico/retablos" },
					{ key: "ajuar", href: "/patrimonio/artistico/ajuar-y-enseres" },
				],
			},
			{ key: "patrimonioMusical", href: "/patrimonio/musical" },
			{ key: "patrimonioLiterario", href: "/patrimonio/literario" },
			{ key: "archivo", href: "/patrimonio/archivo" },
		],
	},
	{
		key: "obraSocial",
		href: "/obra-social",
		overviewKey: "obraSocialOverview",
		children: [
			{ key: "becas", href: "/obra-social/becas-ave-maria", lxxv: true },
			{ key: "jesusAbandonado", href: "/obra-social/jesus-abandonado", lxxv: true },
			{ key: "campanas", href: "/obra-social/campanas", lxxv: true },
			{ key: "colabora", href: "/obra-social/colabora" },
			{ key: "memoria", href: "/obra-social/memoria" },
		],
	},
	{
		key: "lxxv",
		href: "/lxxv-aniversario",
		lxxv: true,
		children: [
			{ key: "lxxvPrograma", href: "/lxxv-aniversario/programa", lxxv: true },
			{ key: "lxxvCultos", href: "/lxxv-aniversario/cultos", lxxv: true },
			{ key: "lxxvSalida", href: "/lxxv-aniversario/salida-extraordinaria", lxxv: true },
			{ key: "lxxvFormacion", href: "/lxxv-aniversario/formacion", lxxv: true },
			{ key: "lxxvConferencias", href: "/lxxv-aniversario/conferencias", lxxv: true },
			{ key: "lxxvExposicion", href: "/lxxv-aniversario/exposicion", lxxv: true },
			{ key: "lxxvPublicaciones", href: "/lxxv-aniversario/publicaciones", lxxv: true },
		],
	},
];

/** Páginas fuera del menú (pie de página): se usan para migas y rutas conocidas. */
export const standaloneNodes: NavNode[] = [
	{ key: "contacto", href: "/contacto" },
	{ key: "avisoLegal", href: "/aviso-legal" },
	{ key: "privacidad", href: "/privacidad" },
	{ key: "cookies", href: "/cookies" },
];

/** Rutas de los botones fijos y del pie. */
export const ctaPaths = {
	join: "/cofradia/hazte-hermano",
	collaborate: "/obra-social/colabora",
	contact: "/contacto",
	agenda: "/actualidad/agenda",
} as const;

export const legalPaths = [
	{ key: "avisoLegal", href: "/aviso-legal" },
	{ key: "privacidad", href: "/privacidad" },
	{ key: "cookies", href: "/cookies" },
] as const satisfies readonly { key: NavKey; href: string }[];

function normalize(path: string): string {
	const clean = path.replace(/^\/en(?=\/|$)/, "").split(/[?#]/)[0].replace(/\/+$/, "");
	return clean === "" ? "/" : clean;
}

function visible(node: NavNode): boolean {
	return (!node.lxxv || isLxxvVisible()) && !isHiddenPath(node.href);
}

function label(locale: Locale, key: NavKey): string {
	return getTranslations(locale).nav.labels[key];
}

function toItem(node: NavNode, locale: Locale): NavItem {
	return {
		key: node.key,
		label: label(locale, node.key),
		href: localizedPath(node.href, locale),
		lxxv: node.lxxv,
		children: (node.children ?? []).filter(visible).map((child) => toItem(child, locale)),
	};
}

/**
 * Menú principal localizado y filtrado (LXXV oculto si la variable está apagada).
 * Solo los dos primeros niveles (sección y páginas hijas).
 */
export function getMainMenu(locale: Locale): NavItem[] {
	return navTree.filter(visible).map((node) => {
		const item = toItem(node, locale);
		return { ...item, children: item.children.map((child) => ({ ...child, children: [] })) };
	});
}

const allNodes = [...navTree, ...standaloneNodes];

/** Cadena de nodos desde la raíz hasta la ruta dada (vacía si no está en el árbol). */
function findChain(path: string, nodes: NavNode[] = allNodes, chain: NavNode[] = []): NavNode[] {
	for (const node of nodes) {
		if (!visible(node)) continue;
		const next = [...chain, node];
		if (node.href === path) return next;
		if (node.children) {
			const found = findChain(path, node.children, next);
			if (found.length) return found;
		}
	}
	return [];
}

/** true si la ruta (española o inglesa) corresponde a una página del árbol visible. */
export function isKnownPath(path: string): boolean {
	return findChain(normalize(path)).length > 0;
}

/** Migas de pan hasta la ruta dada, empezando por Inicio e incluyendo la página actual al final. */
export function getBreadcrumbs(path: string, locale: Locale): NavLink[] {
	const target = normalize(path);
	const home: NavLink = { label: label(locale, "home"), href: localizedPath("/", locale) };
	if (target === "/") return [{ ...home, current: true }];
	const chain = findChain(target);
	return [
		home,
		...chain.map((node, index) => ({
			label: label(locale, node.key),
			href: localizedPath(node.href, locale),
			current: index === chain.length - 1 || undefined,
		})),
	];
}

function sectionLinks(node: NavNode, locale: Locale, currentPath: string): NavLink[] {
	const overview: NavLink = {
		label: label(locale, node.overviewKey ?? node.key),
		href: localizedPath(node.href, locale),
		current: node.href === currentPath || undefined,
	};
	const children = (node.children ?? []).filter(visible).map((child) => ({
		label: label(locale, child.key),
		href: localizedPath(child.href, locale),
		current: child.href === currentPath || (child.children?.some((c) => c.href === currentPath) ?? false) || undefined,
	}));
	return [overview, ...children];
}

/**
 * Navegación entre páginas hermanas para <SectionNav>. Si la ruta tiene hijas, devuelve su propia
 * lista de hijas; si no, la de su padre. Las fichas dinámicas usan su sección más cercana.
 */
export function getSectionNav(path: string, locale: Locale): NavLink[] {
	const target = normalize(path);
	let chain = findChain(target);
	// Las fichas y álbumes dinámicos comparten la navegación de su sección.
	if (chain.length === 0) {
		let ancestor = target;
		while (ancestor.lastIndexOf("/") > 0 && chain.length === 0) {
			ancestor = ancestor.slice(0, ancestor.lastIndexOf("/"));
			chain = findChain(ancestor);
		}
	}
	const self = chain.at(-1);
	if (self?.children?.some(visible)) {
		return sectionLinks(self, locale, target).slice(1);
	}
	const parent = chain.at(-2);
	if (parent) return sectionLinks(parent, locale, target);
	// Las páginas independientes también conservan una navegación lateral útil.
	return navTree.filter(visible).map((node) => ({
		label: label(locale, node.key),
		href: localizedPath(node.href, locale),
		current: node.href === target || undefined,
	}));
}
