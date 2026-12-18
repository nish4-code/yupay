const AMOUNT_FORMATTER = new Intl.NumberFormat("es-PE", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("es-PE", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

const DAY_MONTH_FORMATTER = new Intl.DateTimeFormat("es-PE", {
	day: "2-digit",
	month: "short",
	timeZone: "UTC",
});

const DATE_TIME_FORMATTER = new Intl.DateTimeFormat("es-PE", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
	hour12: false,
});

function cleanMonth(value: string): string {
	return value.replace(/\./g, "");
}

/** Formatea un número con dos decimales y separadores locales (1,234.56). */
export function formatAmount(value: number): string {
	return AMOUNT_FORMATTER.format(Number.isFinite(value) ? value : 0);
}

/** Formatea un importe con su código de moneda, p. ej. S/ 1,180.00 o US$ 1,180.00. */
export function formatCurrency(value: number, currency = "PEN"): string {
	const safeValue = Number.isFinite(value) ? value : 0;
	const code = /^[A-Za-z]{3}$/.test(currency) ? currency.toUpperCase() : "PEN";

	try {
		return new Intl.NumberFormat("es-PE", {
			style: "currency",
			currency: code,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		}).format(safeValue);
	} catch {
		return `${code} ${formatAmount(safeValue)}`;
	}
}

/** Atajo para importes en soles peruanos. */
export function formatSoles(value: number): string {
	return formatCurrency(value, "PEN");
}

/** Formato compacto para ejes de gráficos: S/ 12k, S/ 1.5M. */
export function formatCompactSoles(value: number): string {
	const safeValue = Number.isFinite(value) ? value : 0;
	const abs = Math.abs(safeValue);

	if (abs >= 1_000_000) {
		const millions = safeValue / 1_000_000;
		return `S/ ${millionFormatter(millions)}M`;
	}

	if (abs >= 1_000) {
		const thousands = safeValue / 1_000;
		return `S/ ${thousandFormatter(thousands)}k`;
	}

	return `S/ ${Math.round(safeValue)}`;
}

function thousandFormatter(value: number): string {
	return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

function millionFormatter(value: number): string {
	return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

function parseIsoDate(value: string): Date | null {
	if (!/^\d{4}-\d{2}-\d{2}/.test(value)) return null;
	const date = new Date(`${value.slice(0, 10)}T00:00:00.000Z`);
	return Number.isNaN(date.getTime()) ? null : date;
}

/** 2026-11-08 -> "08 nov 2026". */
export function formatDate(isoDate: string): string {
	if (!isoDate) return "—";
	const date = parseIsoDate(isoDate);
	if (!date) return isoDate;
	return cleanMonth(SHORT_DATE_FORMATTER.format(date));
}

/** 2026-11-08 -> "08 nov", ideal para ejes de gráficos. */
export function formatDayMonth(isoDate: string): string {
	if (!isoDate) return "—";
	const date = parseIsoDate(isoDate);
	if (!date) return isoDate;
	return cleanMonth(DAY_MONTH_FORMATTER.format(date));
}

/** ISO timestamp -> "18 dic 2026, 10:45". */
export function formatDateTime(isoDateTime: string): string {
	const date = new Date(isoDateTime);
	if (Number.isNaN(date.getTime())) return isoDateTime;
	return cleanMonth(DATE_TIME_FORMATTER.format(date));
}

/** YYYY-MM-DD para nombres de archivo. */
export function todayStamp(): string {
	return new Date().toISOString().slice(0, 10);
}

/** Limpia lo que se escribe en un campo de monto: solo dígitos, coma y punto. */
export function sanitizeAmountInput(value: string): string {
	return value.replace(/[^\d.,]/g, "").slice(0, 15);
}

/**
 * Interpreta montos escritos por personas en Perú: acepta "1,180.00",
 * "1,180", "1180.5" o "1180,5". Devuelve null si el texto no es un monto válido.
 */
export function parseAmountInput(raw: string): number | null {
	let cleaned = raw.trim().replace(/\s/g, "").replace(/^S\/\.?/i, "");
	if (!cleaned) return null;

	cleaned = cleaned.replace(/[^\d.,]/g, "");
	if (!cleaned || /^[.,]+$/.test(cleaned)) return null;

	const hasComma = cleaned.includes(",");
	const hasDot = cleaned.includes(".");

	if (hasComma && hasDot) {
		if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
			cleaned = cleaned.replace(/\./g, "").replace(",", ".");
		} else {
			cleaned = cleaned.replace(/,/g, "");
		}
	} else if (hasComma) {
		const parts = cleaned.split(",");
		if (parts.length === 2 && parts[1].length > 0 && parts[1].length <= 2) {
			cleaned = `${parts[0]}.${parts[1]}`;
		} else {
			cleaned = parts.join("");
		}
	} else if (hasDot) {
		const parts = cleaned.split(".");
		if (parts.length > 2) {
			const decimals = parts[parts.length - 1];
			cleaned = `${parts.slice(0, -1).join("")}.${decimals}`;
		}
	}

	const value = Number(cleaned);
	if (!Number.isFinite(value) || value < 0) return null;
	return value;
}

/** 12345678 -> "12,345,678" (para RUC y documentos). */
export function formatIdentifier(value: string): string {
	if (!/^\d+$/.test(value)) return value;
	return new Intl.NumberFormat("es-PE").format(Number(value));
}
