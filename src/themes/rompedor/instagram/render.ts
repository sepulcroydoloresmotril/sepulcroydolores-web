/**
 * Dibujo de las láminas en un canvas, en el formato elegido (4:5, 1:1, 3:4 o historia 9:16).
 * La vista previa y el PNG salen del mismo canvas: lo que se ve es lo que se descarga.
 *
 * Lámina 1: escudo delineado arriba a la derecha y, centrados en el resto, titular gigante (primera parte en color, segunda rellena con la foto y con contorno; cada una
 * puede ocupar varias líneas) y descripción.
 * Lámina 2 (solo con cuerpo): texto. Al final, la foto a sangre y limpia; si es horizontal se puede
 * partir en dos láminas seguidas, que al deslizar forman una sola imagen.
 * Las láminas de texto llevan la foto detrás, tapada por el fondo casi opaco; la segunda línea del
 * titular hace de ventana y deja ver la foto en su sitio.
 */

export interface Format {
	id: string;
	label: string;
	width: number;
	height: number;
	/** Márgenes de arriba y de abajo: las historias dejan libres las zonas que tapa Instagram. */
	top: number;
	bottom: number;
}

const SIDE = 88;
export const FORMATS: Format[] = [
	{ id: "4x5", label: "Publicación 4:5", width: 1080, height: 1350, top: SIDE, bottom: SIDE },
	{ id: "1x1", label: "Cuadrada 1:1", width: 1080, height: 1080, top: SIDE, bottom: SIDE },
	{ id: "3x4", label: "Vertical 3:4", width: 1080, height: 1440, top: SIDE, bottom: SIDE },
	{ id: "9x16", label: "Historia 9:16", width: 1080, height: 1920, top: 250, bottom: 300 },
];
export const formatById = (id: string) => FORMATS.find((format) => format.id === id) ?? FORMATS[0];

const DISPLAY = '"Big Shoulders Display"';
const TEXT = '"IBM Plex Sans"';

export type StyleName = "sepulcro" | "dolores" | "caridad";

export interface Palette {
	/** Fondo de las láminas de texto. */
	bg: string;
	/** Primera parte del titular y filete de la lámina de texto. */
	first: string;
	/** Contorno de la segunda parte. */
	outline: string;
	/** Descripción y cuerpo. */
	ink: string;
}

export interface Photo {
	source: CanvasImageSource;
	width: number;
	height: number;
}

/** Encuadre de la foto: zoom sobre el ajuste a sangre y punto de la foto que queda a la vista (0–1). */
export interface Frame {
	zoom: number;
	x: number;
	y: number;
}

export interface Post {
	format: Format;
	first: string;
	second: string;
	subtitle: string;
	body: string;
	palette: Palette;
	/** Opacidad del fondo sobre la foto (0–1). */
	veil: number;
	photo?: Photo;
	frame: Frame;
	/** Foto partida en dos láminas seguidas (solo fotos horizontales). */
	split: boolean;
	/** Escudo delineado con la leyenda circular, en blanco sobre transparente. */
	logo?: HTMLImageElement;
}

export type SlideKind = "cover" | "body" | "photo" | "left" | "right";

export interface Warning {
	slide: number;
	text: string;
}

/** Una foto es horizontal si es claramente más ancha que alta. */
export const isLandscape = (photo?: Photo) => Boolean(photo && photo.width > photo.height * 1.15);

/** Láminas, en orden: titular, texto si hay cuerpo y la foto (una lámina o dos si se parte). */
export function slidesOf(post: Post): SlideKind[] {
	const slides: SlideKind[] = ["cover"];
	if (post.body.trim()) slides.push("body");
	if (post.split && isLandscape(post.photo)) slides.push("left", "right");
	else slides.push("photo");
	return slides;
}

/** Superficie sobre la que se ajusta la foto: una lámina o, partida, dos seguidas. */
export function photoArea(format: Format, kind: SlideKind) {
	const pair = kind === "left" || kind === "right";
	return { width: format.width * (pair ? 2 : 1), height: format.height, offset: kind === "right" ? format.width : 0 };
}

const upper = (text: string) => text.trim().toLocaleUpperCase("es");

function drawPhoto(ctx: CanvasRenderingContext2D, photo: Photo, frame: Frame, area: { width: number; height: number; offset: number }) {
	const scale = Math.max(area.width / photo.width, area.height / photo.height) * frame.zoom;
	const width = photo.width * scale;
	const height = photo.height * scale;
	ctx.drawImage(photo.source, (area.width - width) * frame.x - area.offset, (area.height - height) * frame.y, width, height);
}

/** Foto detrás y fondo casi opaco encima. */
function drawBackground(ctx: CanvasRenderingContext2D, post: Post) {
	const { width, height } = post.format;
	ctx.fillStyle = post.palette.bg;
	ctx.fillRect(0, 0, width, height);
	if (!post.photo) return;
	drawPhoto(ctx, post.photo, post.frame, photoArea(post.format, "cover"));
	ctx.globalAlpha = post.veil;
	ctx.fillRect(0, 0, width, height);
	ctx.globalAlpha = 1;
}

function setDisplay(ctx: CanvasRenderingContext2D, size: number) {
	ctx.font = `900 ${size}px ${DISPLAY}`;
	if ("letterSpacing" in ctx) ctx.letterSpacing = `${(-0.01 * size).toFixed(2)}px`;
}

function resetSpacing(ctx: CanvasRenderingContext2D) {
	if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
}

/** Borde izquierdo y ancho de la tinta, sin los huecos de la tipografía. */
function ink(ctx: CanvasRenderingContext2D, text: string) {
	const box = ctx.measureText(text);
	return { left: box.actualBoundingBoxLeft, width: box.actualBoundingBoxLeft + box.actualBoundingBoxRight };
}

/** Parte un texto en líneas que caben en `width`; respeta los saltos de línea escritos. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
	const lines: string[] = [];
	for (const paragraph of text.split("\n")) {
		const words = paragraph.split(/\s+/).filter(Boolean);
		if (!words.length) {
			lines.push("");
			continue;
		}
		let line = words[0];
		for (const word of words.slice(1)) {
			const next = `${line} ${word}`;
			if (ctx.measureText(next).width <= width) line = next;
			else {
				lines.push(line);
				line = word;
			}
		}
		lines.push(line);
	}
	return lines;
}

const TITLE_MAX = 330;
/** Por debajo de este cuerpo el titular deja de leerse como letra gigante. */
const TITLE_SMALL = 130;
const SUBTITLE_SIZES = [46, 44, 42, 40, 38, 36, 34];
const SUBTITLE_MAX_LINES = 4;

/** Líneas de una parte del titular: una por cada salto de línea escrito. */
const titleLines = (text: string) => text.split("\n").map(upper).filter(Boolean);

/** Distancia entre líneas del titular, en em: se pisan un poco, como en la web. */
const TITLE_LEADING = 0.84;
/** Alto de la mayúscula con tilde, en em. */
const TITLE_CAP = 0.8;

/** Diámetro del escudo en la esquina, en píxeles de la lámina, y hueco que deja debajo. */
const LOGO_SIZE = 200;
const LOGO_GAP = 48;

/** El escudo en el color del contorno del titular: blanco sobre oscuro, negro sobre claro. */
const tinted = new Map<string, HTMLCanvasElement>();
function tintedLogo(logo: HTMLImageElement, color: string) {
	const key = `${logo.src}|${color}`;
	let canvas = tinted.get(key);
	if (!canvas) {
		canvas = Object.assign(document.createElement("canvas"), { width: logo.naturalWidth, height: logo.naturalHeight });
		const ctx = canvas.getContext("2d")!;
		ctx.drawImage(logo, 0, 0);
		ctx.globalCompositeOperation = "source-in";
		ctx.fillStyle = color;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		tinted.set(key, canvas);
	}
	return canvas;
}

/** Escudo arriba a la derecha, dentro de los márgenes. Devuelve dónde acaba. */
function drawLogo(ctx: CanvasRenderingContext2D, post: Post): number {
	const { width, top } = post.format;
	if (!post.logo?.complete || !post.logo.naturalWidth) return top;
	const height = (LOGO_SIZE * post.logo.naturalHeight) / post.logo.naturalWidth;
	ctx.drawImage(tintedLogo(post.logo, post.palette.outline), width - SIDE - LOGO_SIZE, top, LOGO_SIZE, height);
	return top + height + LOGO_GAP;
}

function drawCover(ctx: CanvasRenderingContext2D, post: Post, scratch: HTMLCanvasElement, warnings: Warning[]) {
	const { width, height, bottom } = post.format;
	const inner = width - SIDE * 2;
	drawBackground(ctx, post);
	// El titular se centra en el hueco que queda bajo el escudo.
	const top = drawLogo(ctx, post);
	const first = titleLines(post.first);
	const second = titleLines(post.second);
	const lineCount = first.length + second.length;

	// Descripción: se reduce hasta que cabe en cuatro líneas.
	let subtitleSize = SUBTITLE_SIZES[0];
	let subtitleLines: string[] = [];
	const subtitle = post.subtitle.trim();
	if (subtitle) {
		for (const candidate of SUBTITLE_SIZES) {
			subtitleSize = candidate;
			ctx.font = `500 ${candidate}px ${TEXT}`;
			subtitleLines = wrap(ctx, subtitle, inner);
			if (subtitleLines.length <= SUBTITLE_MAX_LINES) break;
		}
		if (subtitleLines.length > SUBTITLE_MAX_LINES) warnings.push({ slide: 1, text: "La descripción es larga: pasa de cuatro líneas." });
	}
	const subtitleLeading = subtitleSize * 1.3;
	const subtitleHeight = subtitleLines.length * subtitleLeading;
	const available = height - top - bottom;
	const gapFor = (size: number) => (subtitleLines.length ? Math.max(40, size * 0.16) : 0);

	// Cuerpo del titular: el que hace que la línea más larga llene el ancho, con un tope;
	// si hay muchas líneas, el que deja que todas quepan en alto sobre la descripción.
	setDisplay(ctx, 100);
	const widest = Math.max(...[...first, ...second].map((line) => ink(ctx, line).width), 1);
	resetSpacing(ctx);
	const stroke = (size: number) => Math.max(2.5, size * 0.011);
	const blockHeight = (size: number) => ((lineCount - 1) * TITLE_LEADING + TITLE_CAP) * size;
	const totalHeight = (size: number) => (lineCount ? blockHeight(size) + gapFor(size) : 0) + subtitleHeight;
	const overflows = (size: number) => totalHeight(size) > available;
	let size = Math.min(TITLE_MAX, Math.floor((inner / widest) * 100));
	while (size > 20 && ((widest * size) / 100 + stroke(size) > inner || overflows(size))) size -= 1;
	if (lineCount && size < TITLE_SMALL) warnings.push({ slide: 1, text: "El titular es largo y queda pequeño: prueba con menos palabras o menos líneas." });
	if (lineCount && overflows(size)) warnings.push({ slide: 1, text: "El titular y la descripción no caben juntos: acorta la descripción." });

	// Titular y descripción, juntos y centrados en vertical; alineados a la izquierda.
	const blockTop = top + Math.max(0, (available - totalHeight(size)) / 2);
	const baseline = (index: number) => blockTop + (TITLE_CAP + index * TITLE_LEADING) * size;
	const subtitleTop = lineCount ? baseline(lineCount - 1) + gapFor(size) : blockTop;

	if (subtitleLines.length) {
		ctx.font = `500 ${subtitleSize}px ${TEXT}`;
		ctx.fillStyle = post.palette.ink;
		ctx.textBaseline = "alphabetic";
		subtitleLines.forEach((line, index) => ctx.fillText(line, SIDE, subtitleTop + subtitleSize + index * subtitleLeading));
	}

	setDisplay(ctx, size);
	ctx.fillStyle = post.palette.first;
	first.forEach((line, index) => ctx.fillText(line, SIDE + ink(ctx, line).left, baseline(index)));

	if (second.length) {
		const lineWidth = stroke(size);
		const lines = second.map((line, index) => ({ line, x: SIDE + ink(ctx, line).left + lineWidth / 2, y: baseline(first.length + index) }));
		// Letras huecas que dejan ver la foto en su sitio: primero las letras y luego la foto, solo dentro de ellas.
		const letters = scratch.getContext("2d")!;
		letters.globalCompositeOperation = "source-over";
		letters.clearRect(0, 0, scratch.width, scratch.height);
		setDisplay(letters, size);
		letters.fillStyle = "#000";
		for (const { line, x, y } of lines) letters.fillText(line, x, y);
		letters.globalCompositeOperation = "source-in";
		if (post.photo) drawPhoto(letters, post.photo, post.frame, photoArea(post.format, "cover"));
		else {
			letters.fillStyle = "rgb(150 146 140)";
			letters.fillRect(0, 0, width, height);
		}
		letters.globalCompositeOperation = "source-over";
		ctx.drawImage(scratch, 0, 0);

		ctx.lineWidth = lineWidth;
		ctx.lineJoin = "round";
		ctx.strokeStyle = post.palette.outline;
		for (const { line, x, y } of lines) ctx.strokeText(line, x, y);
	}
	resetSpacing(ctx);
}

const BODY_SIZES = [58, 56, 54, 52, 50, 48, 46, 44, 42, 40, 38, 36, 34, 32];
const RULE_WIDTH = 120;
const RULE_HEIGHT = 10;
const RULE_GAP = 56;

function layoutBody(ctx: CanvasRenderingContext2D, body: string, size: number, inner: number) {
	ctx.font = `400 ${size}px ${TEXT}`;
	const leading = size * 1.38;
	const paragraphs = body
		.trim()
		.split(/\n\s*\n/)
		.map((paragraph) => wrap(ctx, paragraph.trim(), inner));
	const lineCount = paragraphs.reduce((sum, lines) => sum + lines.length, 0);
	const height = lineCount * leading + (paragraphs.length - 1) * size * 0.7;
	return { paragraphs, leading, height };
}

function drawBody(ctx: CanvasRenderingContext2D, post: Post, slide: number, warnings: Warning[]) {
	const { width, height, top, bottom } = post.format;
	const inner = width - SIDE * 2;
	drawBackground(ctx, post);
	const available = height - top - bottom - RULE_HEIGHT - RULE_GAP;
	let size = BODY_SIZES[0];
	let layout = layoutBody(ctx, post.body, size, inner);
	for (const candidate of BODY_SIZES) {
		size = candidate;
		layout = layoutBody(ctx, post.body, size, inner);
		if (layout.height <= available) break;
	}
	if (layout.height > available) warnings.push({ slide, text: "El cuerpo no cabe en la lámina: recórtalo." });

	// Bloque centrado en vertical dentro de la zona libre: filete y texto.
	const blockHeight = RULE_HEIGHT + RULE_GAP + Math.min(layout.height, available);
	let y = top + Math.max(0, (height - top - bottom - blockHeight) / 2);
	ctx.fillStyle = post.palette.first;
	ctx.fillRect(SIDE, y, RULE_WIDTH, RULE_HEIGHT);
	y += RULE_HEIGHT + RULE_GAP;

	ctx.save();
	ctx.beginPath();
	ctx.rect(0, top, width, height - top - bottom);
	ctx.clip();
	ctx.fillStyle = post.palette.ink;
	ctx.textBaseline = "alphabetic";
	ctx.font = `400 ${size}px ${TEXT}`;
	for (const lines of layout.paragraphs) {
		for (const line of lines) {
			ctx.fillText(line, SIDE, y + size);
			y += layout.leading;
		}
		y += size * 0.7;
	}
	ctx.restore();
}

function drawPhotoSlide(ctx: CanvasRenderingContext2D, post: Post, kind: SlideKind) {
	ctx.fillStyle = post.palette.bg;
	ctx.fillRect(0, 0, post.format.width, post.format.height);
	if (post.photo) drawPhoto(ctx, post.photo, post.frame, photoArea(post.format, kind));
}

/** Dibuja todas las láminas en los canvas dados (uno por lámina, ya con el tamaño del formato) y devuelve los avisos. */
export function renderPost(post: Post, canvases: HTMLCanvasElement[], scratch: HTMLCanvasElement): Warning[] {
	const warnings: Warning[] = [];
	const slides = slidesOf(post);
	slides.forEach((kind, index) => {
		const ctx = canvases[index].getContext("2d")!;
		ctx.save();
		if (kind === "cover") drawCover(ctx, post, scratch, warnings);
		else if (kind === "body") drawBody(ctx, post, index + 1, warnings);
		else drawPhotoSlide(ctx, post, kind);
		ctx.restore();
	});
	if (!post.photo) warnings.push({ slide: slides.length, text: "Falta la foto." });
	return warnings;
}
