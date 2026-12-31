/** Fechas de Semana Santa calculadas (sin horas: todo en UTC a medianoche). */

const DAY = 86_400_000;

/** Domingo de Resurrección del calendario gregoriano (algoritmo de Meeus/Jones/Butcher). */
export function easterSunday(year: number): Date {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor(b / 4);
	const e = b % 4;
	const g = Math.floor((8 * b + 13) / 25);
	const h = (19 * a + b - d - g + 15) % 30;
	const i = Math.floor(c / 4);
	const k = c % 4;
	const l = (32 + 2 * e + 2 * i - h - k) % 7;
	const m = Math.floor((a + 11 * h + 22 * l) / 451);
	const month = Math.floor((h + l - 7 * m + 114) / 31);
	const day = ((h + l - 7 * m + 114) % 31) + 1;
	return new Date(Date.UTC(year, month - 1, day));
}

/** Día de hoy en Motril, con independencia de dónde esté el servidor. */
function todayInMotril(now: Date): number {
	const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
	return Date.parse(`${iso}T00:00:00Z`);
}

export interface HolyWeekCountdown {
	/** Próximo Viernes Santo (hoy mismo, si lo es). */
	goodFriday: Date;
	/** Días que faltan; 0 el propio Viernes Santo. */
	days: number;
	/** Viernes de Dolores de ese año, si aún no ha pasado. */
	fridayOfSorrows?: Date;
}

export function getHolyWeekCountdown(now: Date = new Date()): HolyWeekCountdown {
	const today = todayInMotril(now);
	const goodFridayOf = (year: number) => easterSunday(year).getTime() - 2 * DAY;
	const year = new Date(today).getUTCFullYear();
	const goodFriday = goodFridayOf(year) >= today ? goodFridayOf(year) : goodFridayOf(year + 1);
	const fridayOfSorrows = goodFriday - 7 * DAY;
	return {
		goodFriday: new Date(goodFriday),
		days: Math.round((goodFriday - today) / DAY),
		fridayOfSorrows: fridayOfSorrows >= today ? new Date(fridayOfSorrows) : undefined,
	};
}
