/**
 * Visor del manto: dibuja el cartel con su rejilla, deja acercarse y moverse como en un mapa y lleva la selección.
 *
 * La imagen llega en teselas (scripts/manto-teselas.mjs): de lejos bastan cuatro; al acercarse se piden solo las
 * que se ven, con más detalle. Hay dos lienzos: el de abajo pinta manto y rejilla; el de arriba, lo que cambia a
 * menudo (cuadritos con dueño, selección, casilla señalada y números de los bordes).
 *
 * Todo se mide en cuadritos: el punto (0, 0) es la esquina de la casilla 1-1 y `scale` son los píxeles de pantalla
 * por cuadrito. Así la rejilla y los números coinciden siempre con los del cartel.
 */
import geometry from "../../../data/manto/geometria.json";
import type { Locale } from "../../../lib/i18n";
import {
	COLS, PRICE, ROWS, cellsOf, colOf, formatZone, idOf, isOnMantle, rowOf, spanOf, toZones, zoneCells, type Zone,
} from "../../../lib/manto/cuadritos";
import { PRESETS, offerOf, presetOf, quote, type PresetId } from "../../../lib/manto/zonas";
import { CROSS } from "./cross";
import { euros, mantoTexts, presetName } from "./texts";

interface View { x: number; y: number; scale: number }
interface Point { x: number; y: number }
interface Cell { col: number; row: number }

/** Bordes con los números de columna (arriba) y de fila (izquierda), en píxeles. */
const RULER = { left: 30, top: 26 };
/** Aire alrededor del manto, en píxeles. */
const PAD = 10;
const MAX_SCALE = 96;
/** Por debajo de este tamaño un dedo no acierta: el primer toque acerca en vez de elegir. */
const TOUCH_SCALE = 20;
const TOUCH_ZOOM = 36;

const RED = "153, 27, 30";
const INK = "rgb(14, 14, 14)";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const spansZone = (a: Cell, b: Cell): Zone => ({
	col: Math.min(a.col, b.col), row: Math.min(a.row, b.row), lastCol: Math.max(a.col, b.col), lastRow: Math.max(a.row, b.row),
});

export function startViewer(root: HTMLElement, signal: AbortSignal): void {
	const find = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
	const locale = (root.dataset.locale ?? "es") as Locale;
	const t = mantoTexts[locale];
	const stage = find<HTMLElement>("[data-stage]");
	const base = find<HTMLCanvasElement>("[data-base]");
	const marks = find<HTMLCanvasElement>("[data-marks]");
	const baseContext = base.getContext("2d")!;
	const marksContext = marks.getContext("2d")!;
	const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

	let width = 0;
	let height = 0;
	let ratio = 1;
	const view: View = { x: 0, y: 0, scale: 1 };

	const taken = cellsOf(JSON.parse(root.dataset.taken || "[]"));
	const chosen = new Set<number>();
	let takenZones = toZones(taken);
	let chosenZones: Zone[] = [];

	/** Casilla bajo el ratón o elegida con las flechas. */
	let hover: Cell | undefined;
	/** Zona que se está marcando. */
	let area: { from: Cell; to: Cell } | undefined;
	/** Zona predefinida que se señala en el panel. */
	let pointedPreset: PresetId | undefined;
	let tool: "area" | "move" = window.matchMedia("(pointer: coarse)").matches ? "move" : "area";

	/* ---------- Encuadre ---------- */

	const boxWidth = () => width - RULER.left;
	const boxHeight = () => height - RULER.top;
	const fitScale = () => Math.max(1, Math.min((boxWidth() - 2 * PAD) / COLS, (boxHeight() - 2 * PAD) / ROWS));
	const isFitted = () => view.scale <= fitScale() * 1.001;
	const toWorld = (point: Point): Point => ({ x: view.x + (point.x - RULER.left) / view.scale, y: view.y + (point.y - RULER.top) / view.scale });

	/**
	 * Deja el encuadre dentro del manto. Entero va centrado; al acercarse se descentra poco a poco, para que el
	 * punto que se señala no se escape mientras el manto aún cabe a lo ancho.
	 */
	function settle(next: View): View {
		const scale = clamp(next.scale, fitScale(), MAX_SCALE);
		const freedom = clamp((scale / fitScale() - 1) * 4, 0, 1);
		const axis = (value: number, size: number, count: number) => {
			const seen = size / scale;
			const pad = PAD / scale;
			const middle = (count - seen) / 2;
			const reach = Math.abs(count + 2 * pad - seen) / 2;
			return clamp(value, middle - reach * freedom, middle + reach * freedom);
		};
		return { scale, x: axis(next.x, boxWidth(), COLS), y: axis(next.y, boxHeight(), ROWS) };
	}

	/** Encuadre que cambia de escala sin mover el punto `at` de la pantalla, que muestra el punto `world` del manto. */
	function scaledAt(at: Point, scale: number, world = toWorld(at)): View {
		const next = clamp(scale, fitScale(), MAX_SCALE);
		return settle({ scale: next, x: world.x - (at.x - RULER.left) / next, y: world.y - (at.y - RULER.top) / next });
	}

	/** Encuadre centrado en un punto del manto. */
	const centredOn = (world: Point, scale: number) =>
		settle({ scale, x: world.x - boxWidth() / scale / 2, y: world.y - boxHeight() / scale / 2 });

	let motion = 0;
	function stopMotion() {
		cancelAnimationFrame(motion);
		motion = 0;
	}
	function setView(next: View) {
		const isZooming = next.scale !== view.scale;
		Object.assign(view, next);
		redraw();
		requestTiles(isZooming);
		syncControls();
	}
	function glideTo(next: View, duration = 420) {
		stopMotion();
		anchor = undefined;
		if (calm.matches) return setView(next);
		loadTiles(next);
		const from = { ...view };
		const start = performance.now();
		const step = (now: number) => {
			const time = clamp((now - start) / duration, 0, 1);
			const eased = 1 - (1 - time) ** 4;
			const scale = from.scale * (next.scale / from.scale) ** eased;
			// El desplazamiento sigue a 1/escala: así el punto sobre el que se acerca no se mueve.
			const inverse = 1 / next.scale - 1 / from.scale;
			const share = Math.abs(inverse) < 1e-6 ? eased : (1 / scale - 1 / from.scale) / inverse;
			motion = time < 1 ? requestAnimationFrame(step) : 0;
			setView(time < 1 ? { scale, x: from.x + (next.x - from.x) * share, y: from.y + (next.y - from.y) * share } : next);
		};
		motion = requestAnimationFrame(step);
	}

	/* ---------- Teselas ---------- */

	interface Tile { image: HTMLImageElement; ready: boolean }
	const tiles = new Map<string, Tile>();
	const { levels, tileSize, tiles: folder } = geometry;
	const topLevel = levels.length - 1;
	const cellPixels = (level: number) => geometry.cellSize / 2 ** (topLevel - level);

	/** Nivel con la resolución justa para la pantalla. */
	function levelFor(scale: number): number {
		const needed = scale * ratio * 0.85;
		for (let level = 0; level < topLevel; level++) if (cellPixels(level) >= needed) return level;
		return topLevel;
	}

	function visibleTiles(level: number, { x: viewX, y: viewY, scale }: View = view): [x: number, y: number][] {
		const side = tileSize / cellPixels(level);
		const last = (pixels: number) => Math.ceil(pixels / tileSize) - 1;
		const list: [number, number][] = [];
		const right = Math.min(last(levels[level].width), Math.floor((viewX + boxWidth() / scale) / side));
		const bottom = Math.min(last(levels[level].height), Math.floor((viewY + boxHeight() / scale) / side));
		for (let y = Math.max(0, Math.floor(viewY / side)); y <= bottom; y++) {
			for (let x = Math.max(0, Math.floor(viewX / side)); x <= right; x++) list.push([x, y]);
		}
		return list;
	}

	/** Pide las teselas que se ven en un encuadre: el actual o aquel al que se va. */
	function loadTiles(shown: View = view, level = levelFor(shown.scale)) {
		for (const [x, y] of visibleTiles(level, shown)) {
			const key = `${level}/${x}_${y}`;
			const known = tiles.get(key);
			// Se vuelve a poner al final: las que llevan más tiempo sin verse son las primeras en salir.
			tiles.delete(key);
			if (known) {
				tiles.set(key, known);
				continue;
			}
			const tile: Tile = { image: new Image(), ready: false };
			tile.image.decoding = "async";
			tile.image.addEventListener("load", () => {
				tile.ready = true;
				redrawBase();
			});
			tile.image.addEventListener("error", () => tiles.delete(key));
			tile.image.src = `${folder}/${key}.webp`;
			tiles.set(key, tile);
		}
		for (const key of tiles.keys()) {
			if (tiles.size <= 110) break;
			if (!key.startsWith("0/")) tiles.delete(key);
		}
	}

	/**
	 * Mientras se mueve el manto se piden, como mucho, ocho veces por segundo. Mientras se acerca se espera a que
	 * pare: así no se descargan los niveles por los que solo se pasa.
	 */
	let tileTimer = 0;
	function requestTiles(isZooming: boolean) {
		if (tileTimer && !isZooming) return;
		clearTimeout(tileTimer);
		tileTimer = window.setTimeout(() => {
			tileTimer = 0;
			loadTiles();
		}, 120);
	}

	function drawTile(level: number, x: number, y: number) {
		// Si la tesela no ha llegado, se amplía el trozo que le toca de otra con menos detalle.
		for (let up = 0; up <= level; up++) {
			const tile = tiles.get(`${level - up}/${x >> up}_${y >> up}`);
			if (!tile?.ready) continue;
			const part = tileSize / 2 ** up;
			const sx = x * part - (x >> up) * tileSize;
			const sy = y * part - (y >> up) * tileSize;
			const sw = Math.min(part, tile.image.naturalWidth - sx);
			const sh = Math.min(part, tile.image.naturalHeight - sy);
			if (sw <= 0 || sh <= 0) return;
			const side = tileSize / cellPixels(level);
			// Bordes en píxeles enteros: dos teselas vecinas comparten borde y no se ve la junta.
			const left = deviceX(x * side);
			const top = deviceY(y * side);
			const right = deviceX((x + sw / part) * side);
			const bottom = deviceY((y + sh / part) * side);
			baseContext.drawImage(tile.image, sx, sy, sw, sh, left, top, right - left, bottom - top);
			return;
		}
	}

	/* ---------- Dibujo ---------- */

	// El desplazamiento se redondea aparte: al mover, todo avanza los mismos píxeles y las líneas no tiemblan.
	const deviceX = (x: number) => Math.round(x * view.scale * ratio) + Math.round((RULER.left - view.x * view.scale) * ratio);
	const deviceY = (y: number) => Math.round(y * view.scale * ratio) + Math.round((RULER.top - view.y * view.scale) * ratio);
	/** Las líneas van justo encima de las impresas, que no empiezan en el borde exacto de la imagen. */
	const [offsetX, offsetY] = geometry.offset;

	// Silueta del manto: separa las líneas blancas (sobre el bordado) de las negras (fuera).
	const shape = new Image();
	shape.addEventListener("load", () => redrawBase());
	shape.src = `${folder}/silueta.webp`;
	const layer = document.createElement("canvas");
	const layerContext = layer.getContext("2d")!;

	function gridLines(context: CanvasRenderingContext2D, colour: string) {
		const line = Math.max(1, Math.round(view.scale * ratio * 0.036));
		const [left, top, right, bottom] = [deviceX(0), deviceY(0), deviceX(COLS), deviceY(ROWS)];
		const half = Math.floor(line / 2);
		context.fillStyle = colour;
		for (let col = 0; col <= COLS; col++) {
			const x = deviceX(col + offsetX);
			if (x > -line && x < base.width + line) context.fillRect(x - half, top - half, line, bottom - top + line);
		}
		for (let row = 0; row <= ROWS; row++) {
			const y = deviceY(row + offsetY);
			if (y > -line && y < base.height + line) context.fillRect(left - half, y - half, right - left + line, line);
		}
	}

	function drawBase() {
		const context = baseContext;
		context.clearRect(0, 0, base.width, base.height);
		context.imageSmoothingQuality = "high";
		const level = levelFor(view.scale);
		for (const [x, y] of visibleTiles(level)) drawTile(level, x, y);
		gridLines(context, INK);
		if (!shape.complete || !shape.naturalWidth) return;
		layerContext.globalCompositeOperation = "source-over";
		layerContext.clearRect(0, 0, layer.width, layer.height);
		gridLines(layerContext, "#fff");
		layerContext.globalCompositeOperation = "destination-in";
		layerContext.drawImage(shape, deviceX(0), deviceY(0), deviceX(COLS) - deviceX(0), deviceY(ROWS) - deviceY(0));
		context.drawImage(layer, 0, 0);
	}

	const isSeen = ({ col, row, lastCol, lastRow }: Zone) =>
		lastCol >= view.x && col - 1 <= view.x + boxWidth() / view.scale && lastRow >= view.y && row - 1 <= view.y + boxHeight() / view.scale;

	const isWhole = ({ col, row, lastCol, lastRow }: Zone) =>
		col - 1 >= view.x && lastCol <= view.x + boxWidth() / view.scale && row - 1 >= view.y && lastRow <= view.y + boxHeight() / view.scale;

	function fillZones(context: CanvasRenderingContext2D, zones: Zone[], colour: string) {
		context.fillStyle = colour;
		for (const zone of zones) {
			if (!isSeen(zone)) continue;
			const x = deviceX(zone.col - 1);
			const y = deviceY(zone.row - 1);
			context.fillRect(x, y, deviceX(zone.lastCol) - x, deviceY(zone.lastRow) - y);
		}
	}

	/** Contorno de un conjunto de cuadritos: solo los lados que dan a uno que no está en él. */
	function outline(context: CanvasRenderingContext2D, cells: ReadonlySet<number>, colour: string, line: number) {
		context.fillStyle = colour;
		const lastCol = view.x + boxWidth() / view.scale + 1;
		const lastRow = view.y + boxHeight() / view.scale + 1;
		for (const id of cells) {
			const col = colOf(id);
			const row = rowOf(id);
			if (col < view.x || col > lastCol || row < view.y || row > lastRow) continue;
			const [x0, y0, x1, y1] = [deviceX(col - 1), deviceY(row - 1), deviceX(col), deviceY(row)];
			const has = (stepX: number, stepY: number) =>
				col + stepX >= 1 && col + stepX <= COLS && row + stepY >= 1 && row + stepY <= ROWS && cells.has(id + stepX + stepY * COLS);
			if (!has(0, -1)) context.fillRect(x0, y0, x1 - x0, line);
			if (!has(0, 1)) context.fillRect(x0, y1 - line, x1 - x0, line);
			if (!has(-1, 0)) context.fillRect(x0, y0, line, y1 - y0);
			if (!has(1, 0)) context.fillRect(x1 - line, y0, line, y1 - y0);
			// Rincón de un hueco: une los dos lados que dibujan las casillas vecinas.
			for (const stepX of [-1, 1]) {
				for (const stepY of [-1, 1]) {
					if (has(stepX, 0) && has(0, stepY) && !has(stepX, stepY)) context.fillRect(stepX < 0 ? x0 : x1 - line, stepY < 0 ? y0 : y1 - line, line, line);
				}
			}
		}
	}

	/**
	 * La cruz potenzada del escudo, sola, en cada cuadrito con dueño: se distinguen también sin ver el color.
	 * Las medidas se redondean con la misma paridad para que quede centrada y nítida aunque sea pequeña.
	 */
	function crosses(context: CanvasRenderingContext2D) {
		if (view.scale < 8) return;
		const side = view.scale * ratio * 0.7;
		const line = Math.max(1, Math.round(side * CROSS.line));
		const even = (value: number) => line + 2 * Math.max(1, Math.round((value - line) / 2));
		const full = even(side);
		const head = even(side * CROSS.head);
		const [start, inner, far] = [(full - head) / 2, (full - line) / 2, full - line];
		const cross = new Path2D();
		cross.rect(inner, 0, line, full);
		cross.rect(0, inner, full, line);
		cross.rect(start, 0, head, line);
		cross.rect(start, far, head, line);
		cross.rect(0, start, line, head);
		cross.rect(far, start, line, head);
		context.fillStyle = "#fff";
		for (const zone of takenZones) {
			if (!isSeen(zone)) continue;
			for (let row = zone.row; row <= zone.lastRow; row++) {
				for (let col = zone.col; col <= zone.lastCol; col++) {
					const x = Math.round((deviceX(col - 1) + deviceX(col) - full) / 2);
					const y = Math.round((deviceY(row - 1) + deviceY(row) - full) / 2);
					context.setTransform(1, 0, 0, 1, x, y);
					context.fill(cross);
				}
			}
		}
		context.resetTransform();
	}

	/** Números de los bordes. Si no caben todos, de cinco en cinco o de diez en diez. */
	function rulers(context: CanvasRenderingContext2D) {
		const left = RULER.left * ratio;
		const top = RULER.top * ratio;
		context.fillStyle = "#fff";
		context.fillRect(0, 0, marks.width, top);
		context.fillRect(0, 0, left, marks.height);

		const marked = area ? spansZone(area.from, area.to) : hover && { ...hover, lastCol: hover.col, lastRow: hover.row };
		const family = getComputedStyle(root).fontFamily;
		const size = 12 * ratio;
		context.textAlign = "center";
		context.textBaseline = "middle";
		const every = (room: number) => [1, 5, 10].find((step) => step * view.scale >= room) ?? 10;

		const axis = (count: number, step: number, first: number | undefined, last: number | undefined, place: (n: number) => void) => {
			for (let n = 1; n <= count; n++) {
				const isMarked = first !== undefined && (n === first || n === last);
				// Al lado de una casilla señalada no se escribe otro número que lo pise.
				const isCrowded = first !== undefined && !isMarked && step > 1 && Math.min(Math.abs(n - first), Math.abs(n - last!)) * view.scale < 18;
				if (isMarked || (!isCrowded && (n % step === 0 || n === 1))) {
					context.font = `${isMarked ? 700 : 500} ${size}px ${family}`;
					context.fillStyle = isMarked ? `rgb(${RED})` : INK;
					place(n);
				}
			}
		};
		if (marked) {
			context.fillStyle = `rgba(${RED}, .16)`;
			const x = Math.max(left, deviceX(marked.col - 1));
			const y = Math.max(top, deviceY(marked.row - 1));
			context.fillRect(x, 0, Math.max(0, deviceX(marked.lastCol) - x), top);
			context.fillRect(0, y, left, Math.max(0, deviceY(marked.lastRow) - y));
		}
		axis(COLS, every(21), marked?.col, marked?.lastCol, (n) => {
			const x = (deviceX(n - 1) + deviceX(n)) / 2;
			if (x >= left && x <= marks.width) context.fillText(String(n), x, top / 2);
		});
		axis(ROWS, every(14), marked?.row, marked?.lastRow, (n) => {
			const y = (deviceY(n - 1) + deviceY(n)) / 2;
			if (y >= top && y <= marks.height) context.fillText(String(n), left / 2, y);
		});
		context.fillStyle = INK;
		context.fillRect(left - ratio, top - ratio, marks.width, ratio);
		context.fillRect(left - ratio, top - ratio, ratio, marks.height);
	}

	function drawMarks() {
		const context = marksContext;
		context.clearRect(0, 0, marks.width, marks.height);
		const line = Math.max(2 * ratio, Math.round(view.scale * ratio * 0.08));
		fillZones(context, takenZones, `rgba(${RED}, .84)`);
		crosses(context);
		fillZones(context, chosenZones, "rgba(255, 255, 255, .72)");
		outline(context, chosen, `rgb(${RED})`, line);
		if (pointedPreset) {
			const cells = PRESETS.get(pointedPreset)!;
			fillZones(context, presetZones(pointedPreset), "rgba(255, 255, 255, .35)");
			outline(context, cells, INK, 5 * ratio);
			outline(context, cells, "#fff", 3 * ratio);
		}
		const pointed = area ? spansZone(area.from, area.to) : hover && { ...hover, lastCol: hover.col, lastRow: hover.row };
		if (pointed) {
			const [x, y] = [deviceX(pointed.col - 1), deviceY(pointed.row - 1)];
			const [w, h] = [deviceX(pointed.lastCol) - x, deviceY(pointed.lastRow) - y];
			context.fillStyle = "rgba(255, 255, 255, .35)";
			context.fillRect(x, y, w, h);
			// Doble filete, negro y blanco: se ve igual sobre el oro, el terciopelo y el papel.
			context.lineWidth = 4 * ratio;
			context.strokeStyle = INK;
			context.strokeRect(x, y, w, h);
			context.lineWidth = 2 * ratio;
			context.strokeStyle = "#fff";
			context.strokeRect(x, y, w, h);
		}
		rulers(context);
	}

	const zonesByPreset = new Map<PresetId, Zone[]>();
	function presetZones(id: PresetId): Zone[] {
		if (!zonesByPreset.has(id)) zonesByPreset.set(id, toZones(PRESETS.get(id)!));
		return zonesByPreset.get(id)!;
	}

	let frame = 0;
	let baseIsStale = false;
	function paint() {
		cancelAnimationFrame(frame);
		frame = 0;
		if (baseIsStale) drawBase();
		baseIsStale = false;
		drawMarks();
	}
	function redraw(withBase = true) {
		baseIsStale ||= withBase;
		frame ||= requestAnimationFrame(paint);
	}
	const redrawBase = () => redraw(true);
	const redrawMarks = () => redraw(false);

	/* ---------- Selección ---------- */

	const readout = find<HTMLElement>("[data-readout]");
	const help = find<HTMLElement>("[data-help]");
	const list = find<HTMLElement>("[data-zones]");
	const listTitle = find<HTMLElement>("[data-zones-title]");
	const presetButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-preset]")];
	const total = find<HTMLElement>("[data-total]");
	const count = find<HTMLElement>("[data-count]");
	const message = find<HTMLElement>("[data-message]");
	const clearButton = find<HTMLButtonElement>("[data-clear]");
	const reserveButton = find<HTMLButtonElement>("[data-reserve]");
	const canReserve = root.dataset.open !== undefined;
	let isSending = false;

	/** Cuadritos que cambiarían al soltar: si se empieza en uno elegido, se quitan; si no, se añaden los libres. */
	function areaChange({ from, to }: { from: Cell; to: Cell }) {
		const cells = zoneCells(spansZone(from, to));
		const removes = chosen.has(idOf(from.col, from.row));
		return { removes, cells: cells.filter((id) => (removes ? chosen.has(id) : !taken.has(id) && !chosen.has(id))) };
	}

	function applyArea(change: { from: Cell; to: Cell }) {
		const { removes, cells } = areaChange(change);
		for (const id of cells) removes ? chosen.delete(id) : chosen.add(id);
		if (cells.length) {
			message.textContent = canReserve ? "" : t.closed;
			selectionChanged();
		}
	}

	const isChosen = (cells: number[]) => cells.length > 0 && cells.every((cell) => chosen.has(cell));

	function syncPresets() {
		for (const button of presetButtons) {
			const { free, amount } = offerOf(button.dataset.preset as PresetId, taken);
			button.disabled = free.length === 0;
			button.setAttribute("aria-pressed", String(isChosen(free)));
			button.querySelector("[data-price]")!.textContent = free.length ? euros(amount, locale) : t.taken;
		}
	}

	/** Elige la zona entera, salvo lo que ya tiene dueño; si ya estaba elegida, la quita. */
	function togglePreset(id: PresetId) {
		const cells = offerOf(id, taken).free;
		const removes = isChosen(cells);
		for (const cell of cells) removes ? chosen.delete(cell) : chosen.add(cell);
		message.textContent = canReserve ? "" : t.closed;
		selectionChanged();
		if (!removes && !presetZones(id).every(isWhole)) showCells(PRESETS.get(id)!);
	}

	/** Lo elegido, por filas de la lista: primero las zonas completas y después el resto, en rectángulos. */
	const rowsOf = ({ offers, rest }: ReturnType<typeof quote>) => [
		...offers.map(({ id, amount }) => ({ key: id, name: presetName(id, locale), amount })),
		...toZones(rest).map((zone) => ({
			key: formatZone(zone),
			name: t.zone(zone.col, zone.lastCol, zone.row, zone.lastRow),
			amount: zoneCells(zone).length * PRICE,
		})),
	];
	/** Cuadritos de una fila de la lista. */
	const cellsOfRow = (key: string): ReadonlySet<number> => PRESETS.get(key as PresetId) ?? cellsOf([key]);

	function selectionChanged() {
		chosenZones = toZones(chosen);
		syncPresets();
		const bill = quote(chosen, taken);
		total.textContent = euros(bill.amount, locale);
		count.textContent = chosen.size ? t.count(chosen.size) : t.none;
		reserveButton.textContent = isSending ? t.sending : t.reserve(chosen.size || 2);
		reserveButton.disabled = !canReserve || isSending || chosen.size === 0;
		clearButton.hidden = chosen.size === 0;
		clearButton.disabled = isSending;
		listTitle.hidden = chosen.size === 0;
		list.replaceChildren(...rowsOf(bill).map(({ key, name, amount }) => {
			const item = document.createElement("li");
			const show = document.createElement("button");
			show.type = "button";
			show.dataset.show = key;
			show.title = t.show;
			show.textContent = name;
			const price = document.createElement("span");
			price.textContent = euros(amount, locale);
			const remove = document.createElement("button");
			remove.type = "button";
			remove.dataset.remove = key;
			remove.setAttribute("aria-label", `${t.remove}: ${name}`);
			remove.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>';
			item.append(show, price, remove);
			return item;
		}));
		updateReadout();
		redrawMarks();
	}

	function updateReadout() {
		if (area && (area.from.col !== area.to.col || area.from.row !== area.to.row)) {
			const zone = spansZone(area.from, area.to);
			const { removes, cells } = areaChange(area);
			readout.textContent = `${t.zone(zone.col, zone.lastCol, zone.row, zone.lastRow)} · ${removes ? "−" : "+"}${t.count(cells.length)}`;
			return;
		}
		if (pointedPreset) {
			const { free, amount } = offerOf(pointedPreset, taken);
			const gone = PRESETS.get(pointedPreset)!.size - free.length;
			readout.textContent = [presetName(pointedPreset, locale), t.count(free.length), ...(gone ? [t.alreadyTaken(gone)] : []), euros(amount, locale)].join(" · ");
			return;
		}
		if (!hover) {
			readout.textContent = "";
			return;
		}
		const id = idOf(hover.col, hover.row);
		const state = !isOnMantle(hover.col, hover.row) ? t.outside : taken.has(id) ? t.taken : chosen.has(id) ? t.mine : t.free;
		const preset = isOnMantle(hover.col, hover.row) ? presetOf(id) : undefined;
		readout.textContent = [t.cell(hover.col, hover.row), ...(preset ? [presetName(preset, locale)] : []), state].join(" · ");
	}

	function setHover(cell: Cell | undefined) {
		if (cell?.col === hover?.col && cell?.row === hover?.row) return;
		hover = cell;
		updateReadout();
		redrawMarks();
	}

	function showTaken(zones: unknown[]) {
		taken.clear();
		for (const id of cellsOf(zones)) taken.add(id);
		takenZones = toZones(taken);
		find<HTMLElement>("[data-taken-count]").textContent = taken.size ? `(${taken.size})` : "";
		const lost = [...chosen].filter((id) => taken.has(id));
		for (const id of lost) chosen.delete(id);
		selectionChanged();
		return lost.length;
	}

	async function refresh() {
		try {
			const response = await fetch("/theme-r/manto/cuadritos", { signal });
			if (!response.ok || isSending) return;
			const lost = showTaken((await response.json()).taken);
			if (lost) message.textContent = t.lost(lost);
		} catch { /* Sin conexión se sigue con lo que ya se sabía. */ }
	}

	async function reserve() {
		isSending = true;
		selectionChanged();
		message.textContent = "";
		let text = t.failed;
		try {
			const response = await fetch("/theme-r/manto/cuadritos", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ zones: chosenZones.map(formatZone) }),
				signal,
			});
			const answer = await response.json();
			if (response.status === 201) {
				chosen.clear();
				showTaken(answer.taken);
				text = t.done(answer.cells, answer.ref);
				root.dispatchEvent(new CustomEvent("manto:donated"));
			} else if (answer.error === "taken") {
				text = t.lost(showTaken(answer.taken));
			} else if (answer.error === "closed") {
				text = t.closed;
			}
		} catch {
			if (signal.aborted) return;
		}
		isSending = false;
		selectionChanged();
		message.textContent = text;
	}

	/* ---------- Ratón y dedos ---------- */

	const pointAt = (event: MouseEvent): Point => {
		const box = stage.getBoundingClientRect();
		return { x: event.clientX - box.left, y: event.clientY - box.top };
	};
	/** Casilla de un punto de la pantalla; con `keep`, la más próxima si cae fuera de la rejilla. */
	function cellAt(point: Point, keep = false): Cell | undefined {
		const world = toWorld(point);
		const cell = { col: Math.floor(world.x) + 1, row: Math.floor(world.y) + 1 };
		if (keep) return { col: clamp(cell.col, 1, COLS), row: clamp(cell.row, 1, ROWS) };
		const isInside = point.x >= RULER.left && point.y >= RULER.top && cell.col >= 1 && cell.col <= COLS && cell.row >= 1 && cell.row <= ROWS;
		return isInside ? cell : undefined;
	}

	const pointers = new Map<number, Point>();
	type Gesture =
		| { kind: "press"; from: Point; moves: boolean; isTouch: boolean }
		| { kind: "move"; last: Point; at: number; speed: Point }
		| { kind: "area" }
		| { kind: "pinch"; distance: number; scale: number; world: Point };
	let gesture: Gesture | undefined;
	let spaceIsDown = false;

	const pinchOf = () => {
		const [a, b] = [...pointers.values()];
		return { distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), centre: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
	};

	stage.addEventListener("pointerdown", (event) => {
		if (event.button > 1 || (event.target as Element).closest("a, button")) return;
		stopMotion();
		anchor = undefined;
		const point = pointAt(event);
		pointers.set(event.pointerId, point);
		stage.setPointerCapture(event.pointerId);
		if (pointers.size === 2) {
			const { distance, centre } = pinchOf();
			area = undefined;
			gesture = { kind: "pinch", distance, scale: view.scale, world: toWorld(centre) };
			redrawMarks();
		} else if (pointers.size === 1) {
			gesture = { kind: "press", from: point, moves: tool === "move" || event.button === 1 || spaceIsDown, isTouch: event.pointerType === "touch" };
		}
		// Con el botón central no se abre el desplazamiento automático del navegador.
		if (event.button === 1) event.preventDefault();
	}, { signal });

	stage.addEventListener("pointermove", (event) => {
		const point = pointAt(event);
		if (!pointers.has(event.pointerId)) {
			if (event.pointerType !== "touch") setHover(cellAt(point));
			return;
		}
		pointers.set(event.pointerId, point);
		if (gesture?.kind === "pinch" && pointers.size === 2) {
			const { distance, centre } = pinchOf();
			const scale = clamp((gesture.scale * distance) / gesture.distance, fitScale(), MAX_SCALE);
			setView(settle({ scale, x: gesture.world.x - (centre.x - RULER.left) / scale, y: gesture.world.y - (centre.y - RULER.top) / scale }));
			return;
		}
		if (gesture?.kind === "press" && Math.hypot(point.x - gesture.from.x, point.y - gesture.from.y) > (gesture.isTouch ? 9 : 4)) {
			if (gesture.moves) {
				gesture = { kind: "move", last: gesture.from, at: event.timeStamp, speed: { x: 0, y: 0 } };
				hover = undefined;
				stage.dataset.cursor = "moving";
			} else {
				area = { from: cellAt(gesture.from, true)!, to: cellAt(point, true)! };
				gesture = { kind: "area" };
			}
		}
		if (gesture?.kind === "move") {
			const elapsed = Math.max(1, event.timeStamp - gesture.at);
			const step = { x: point.x - gesture.last.x, y: point.y - gesture.last.y };
			gesture.speed = { x: step.x / elapsed, y: step.y / elapsed };
			gesture.last = point;
			gesture.at = event.timeStamp;
			setView(settle({ ...view, x: view.x - step.x / view.scale, y: view.y - step.y / view.scale }));
		} else if (gesture?.kind === "area" && area) {
			area.to = cellAt(point, true)!;
			hover = undefined;
			updateReadout();
			redrawMarks();
		}
	}, { signal });

	/** Al soltar, el manto se desliza un poco más y se frena. */
	function coast(speed: Point) {
		if (calm.matches || Math.hypot(speed.x, speed.y) < 0.2) return;
		const reach = 160;
		glideTo(settle({ ...view, x: view.x - (speed.x * reach) / view.scale, y: view.y - (speed.y * reach) / view.scale }), 600);
	}

	function release(event: PointerEvent, isCancelled: boolean) {
		if (!pointers.delete(event.pointerId)) return;
		const point = pointAt(event);
		const ended = gesture;
		gesture = undefined;
		syncCursor();
		if (ended?.kind === "pinch") {
			// Queda un dedo: sigue moviendo el manto, sin marcar nada por accidente.
			const [rest] = pointers.values();
			if (rest) gesture = { kind: "move", last: rest, at: event.timeStamp, speed: { x: 0, y: 0 } };
			return;
		}
		const marked = area;
		area = undefined;
		if (isCancelled) return redrawMarks();
		if (ended?.kind === "area" && marked) applyArea(marked);
		else if (ended?.kind === "move" && event.timeStamp - ended.at < 60) coast(ended.speed);
		else if (ended?.kind === "press") {
			const cell = cellAt(ended.from);
			if (!cell) return;
			if (ended.isTouch && view.scale < TOUCH_SCALE) return glideTo(scaledAt(point, TOUCH_ZOOM));
			hover = cell;
			applyArea({ from: cell, to: cell });
		}
		updateReadout();
		redrawMarks();
	}
	stage.addEventListener("pointerup", (event) => release(event, false), { signal });
	stage.addEventListener("pointercancel", (event) => release(event, true), { signal });
	stage.addEventListener("pointerleave", () => { if (!pointers.size) setHover(undefined); }, { signal });
	// Dos dedos amplían el manto, nunca la página (Safari no lo impide solo con touch-action).
	stage.addEventListener("touchmove", (event) => { if (event.touches.length > 1 && event.cancelable) event.preventDefault(); }, { signal, passive: false });

	/** Punto del manto sobre el que se acerca la rueda: no cambia mientras el ratón siga quieto. */
	let anchor: { at: Point; world: Point } | undefined;
	stage.addEventListener("wheel", (event) => {
		// Rueda con Ctrl o Cmd, o pellizco en el panel táctil: acercar. Sin ella, mover el manto si está ampliado;
		// al llegar al borde sigue la página, como en cualquier zona con desplazamiento propio.
		const unit = event.deltaMode === 1 ? 16 : 1;
		if (event.ctrlKey || event.metaKey) {
			event.preventDefault();
			stopMotion();
			const at = pointAt(event);
			if (!anchor || Math.hypot(anchor.at.x - at.x, anchor.at.y - at.y) > 3) anchor = { at, world: toWorld(at) };
			setView(scaledAt(at, view.scale * Math.exp(-clamp(event.deltaY * unit, -60, 60) * 0.008), anchor.world));
			setHover(cellAt(pointAt(event)));
			return;
		}
		const [dx, dy] = event.shiftKey && !event.deltaX ? [event.deltaY, 0] : [event.deltaX, event.deltaY];
		const next = settle({ ...view, x: view.x + (dx * unit) / view.scale, y: view.y + (dy * unit) / view.scale });
		if (Math.abs(next.x - view.x) + Math.abs(next.y - view.y) < 1e-3) return;
		anchor = undefined;
		event.preventDefault();
		stopMotion();
		setView(next);
		setHover(cellAt(pointAt(event)));
	}, { signal, passive: false });

	/* ---------- Teclado ---------- */

	const centre = (): Point => ({ x: RULER.left + boxWidth() / 2, y: RULER.top + boxHeight() / 2 });
	const ARROWS: Record<string, Point> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } };

	function reveal(cell: Cell) {
		const seen = { w: boxWidth() / view.scale, h: boxHeight() / view.scale };
		const x = clamp(view.x, cell.col - seen.w + 0.5, cell.col - 1.5);
		const y = clamp(view.y, cell.row - seen.h + 0.5, cell.row - 1.5);
		if (x !== view.x || y !== view.y) setView(settle({ ...view, x, y }));
	}

	stage.addEventListener("keydown", (event) => {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const arrow = ARROWS[event.key];
		if (arrow) {
			const from = area?.to ?? hover;
			const next = from ? { col: from.col + arrow.x, row: clamp(from.row + arrow.y, 1, ROWS) } : { col: Math.ceil(COLS / 2), row: Math.ceil(ROWS / 2) };
			const [first, last] = spanOf(next.row);
			next.col = clamp(next.col, first, last);
			area = event.shiftKey ? { from: area?.from ?? from ?? next, to: next } : undefined;
			hover = next;
			reveal(next);
			updateReadout();
			redrawMarks();
		} else if (event.key === "Enter" || (event.key === " " && !pointers.size && hover)) {
			if (event.repeat) return event.preventDefault();
			if (area || hover) applyArea(area ?? { from: hover!, to: hover! });
			area = undefined;
			updateReadout();
			redrawMarks();
		} else if (event.key === " ") {
			spaceIsDown = true;
			syncCursor();
		} else if (event.key === "+" || event.key === "=") zoomBy(1.6);
		else if (event.key === "-") zoomBy(1 / 1.6);
		else if (event.key === "0") showAll();
		else if (event.key === "Escape" && area) {
			area = undefined;
			updateReadout();
			redrawMarks();
		} else return;
		event.preventDefault();
	}, { signal });
	window.addEventListener("keyup", (event) => {
		if (event.key !== " ") return;
		spaceIsDown = false;
		syncCursor();
	}, { signal });

	/* ---------- Botones ---------- */

	const toolButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-tool]")];
	const zoomButton = (name: string) => find<HTMLButtonElement>(`[data-zoom="${name}"]`);

	function zoomBy(factor: number) {
		const focus = hover ? { x: RULER.left + (hover.col - 0.5 - view.x) * view.scale, y: RULER.top + (hover.row - 0.5 - view.y) * view.scale } : centre();
		glideTo(scaledAt(focus, view.scale * factor));
	}
	const showAll = () => glideTo(settle({ x: 0, y: 0, scale: fitScale() }));
	/** Encuadra un conjunto de cuadritos con algo de aire alrededor. */
	function showCells(cells: ReadonlySet<number>) {
		const colsSeen = [...cells].map(colOf);
		const rowsSeen = [...cells].map(rowOf);
		const [left, right] = [Math.min(...colsSeen) - 1, Math.max(...colsSeen)];
		const [top, bottom] = [Math.min(...rowsSeen) - 1, Math.max(...rowsSeen)];
		const scale = Math.min(boxWidth() / (right - left + 8), boxHeight() / (bottom - top + 8), 48);
		glideTo(centredOn({ x: (left + right) / 2, y: (top + bottom) / 2 }, Math.max(scale, fitScale())));
	}

	function syncCursor() {
		stage.dataset.cursor = tool === "move" || spaceIsDown ? "move" : "area";
	}
	function syncControls() {
		zoomButton("in").disabled = view.scale >= MAX_SCALE * 0.999;
		zoomButton("out").disabled = zoomButton("fit").disabled = isFitted();
		// Con el manto entero y sin marcar zona, un dedo en vertical desplaza la página.
		stage.style.touchAction = tool === "move" && isFitted() ? "pan-y" : "none";
	}
	function setTool(next: typeof tool) {
		tool = next;
		const isTouch = window.matchMedia("(pointer: coarse)").matches;
		help.textContent = isTouch ? (tool === "area" ? t.helpTouchArea : t.helpTouch) : tool === "area" ? t.helpArea : t.helpMove;
		for (const button of toolButtons) button.setAttribute("aria-pressed", String(button.dataset.tool === tool));
		syncCursor();
		syncControls();
	}

	root.addEventListener("click", (event) => {
		const button = (event.target as Element).closest<HTMLButtonElement>("button");
		if (!button) return;
		const { tool: nextTool, zoom, show, remove, preset } = button.dataset;
		if (nextTool) setTool(nextTool as typeof tool);
		else if (zoom === "in") zoomBy(1.8);
		else if (zoom === "out") zoomBy(1 / 1.8);
		else if (zoom === "fit") showAll();
		else if (preset) togglePreset(preset as PresetId);
		else if (show) showCells(cellsOfRow(show));
		else if (remove) {
			const index = [...list.querySelectorAll("[data-remove]")].indexOf(button);
			for (const id of cellsOfRow(remove)) chosen.delete(id);
			selectionChanged();
			// El foco pasa a la fila que ocupa su sitio, para seguir quitando con el teclado.
			const rest = list.querySelectorAll<HTMLButtonElement>("[data-remove]");
			(rest[Math.min(index, rest.length - 1)] ?? stage).focus({ preventScroll: true });
		} else if (button === clearButton) {
			chosen.clear();
			selectionChanged();
			stage.focus({ preventScroll: true });
		} else if (button === reserveButton) void reserve();
	}, { signal });

	// Al pasar por una zona del panel, o llegar a ella con el teclado, se señala en el manto.
	function pointAtPreset(id: PresetId | undefined) {
		if (id === pointedPreset) return;
		pointedPreset = id;
		updateReadout();
		redrawMarks();
	}
	for (const button of presetButtons) {
		const id = button.dataset.preset as PresetId;
		button.addEventListener("pointerenter", (event) => { if (event.pointerType !== "touch") pointAtPreset(id); }, { signal });
		button.addEventListener("pointerleave", () => pointAtPreset(undefined), { signal });
		button.addEventListener("focus", () => { if (button.matches(":focus-visible")) pointAtPreset(id); }, { signal });
		button.addEventListener("blur", () => pointAtPreset(undefined), { signal });
	}

	const scroller = find<HTMLElement>("[data-scroll]");
	/** Difumina el panel por el lado en el que queda contenido (ver Manto.astro). */
	function syncFade() {
		const below = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;
		scroller.style.setProperty("--before", scroller.scrollTop > 1 ? "2.5rem" : "0px");
		scroller.style.setProperty("--after", below > 1 ? "2.5rem" : "0px");
	}
	scroller.addEventListener("scroll", syncFade, { signal, passive: true });

	/* ---------- Arranque ---------- */

	const observer = new ResizeObserver(() => {
		const wasFitted = width === 0 || isFitted();
		const world = toWorld(centre());
		width = stage.clientWidth;
		height = stage.clientHeight;
		if (!width || !height) return;
		ratio = Math.min(window.devicePixelRatio || 1, 3);
		for (const canvas of [base, marks, layer]) {
			canvas.width = Math.round(width * ratio);
			canvas.height = Math.round(height * ratio);
		}
		setView(wasFitted ? settle({ x: 0, y: 0, scale: fitScale() }) : centredOn(world, view.scale));
		// Cambiar el tamaño vacía los lienzos: se pintan ya, sin dejar un fotograma en blanco.
		paint();
		loadTiles(view, 0);
	});
	observer.observe(stage);
	const panelObserver = new ResizeObserver(syncFade);
	for (const part of [scroller, ...scroller.children]) panelObserver.observe(part);

	setTool(tool);
	showTaken(JSON.parse(root.dataset.taken || "[]"));
	// Los números se dibujan con la tipografía de la página: se repasan cuando termina de cargar.
	void document.fonts.ready.then(redrawMarks);
	document.addEventListener("visibilitychange", () => { if (!document.hidden) void refresh(); }, { signal });
	signal.addEventListener("abort", () => {
		observer.disconnect();
		panelObserver.disconnect();
		stopMotion();
		cancelAnimationFrame(frame);
		clearTimeout(tileTimer);
	});
}
