/**
 * Fórmulas tributarias peruanas usadas por Yupay.
 * Los importes se redondean a dos decimales por operación para que el
 * desglose siempre cuadre (base + IGV = total).
 */

export const IGV_RATE = 0.18;
export const IGV_PERCENT = 18;

export type IgvMode = "add" | "extract";

export interface IgvBreakdown {
	/** Base imponible o valor de venta. */
	base: number;
	/** IGV calculado (18%). */
	igv: number;
	/** Importe total con IGV incluido. */
	total: number;
}

/** Redondeo comercial a dos decimales, seguro frente a errores de coma flotante. */
export function round2(value: number): number {
	if (!Number.isFinite(value)) return 0;
	const sign = value < 0 ? -1 : 1;
	return (sign * Math.round((Math.abs(value) + Number.EPSILON) * 100)) / 100;
}

/** Calcula el IGV cuando el monto ingresado es la base imponible (sin IGV). */
export function addIgv(amount: number): IgvBreakdown {
	const base = round2(Math.max(0, Number.isFinite(amount) ? amount : 0));
	const igv = round2(base * IGV_RATE);
	return { base, igv, total: round2(base + igv) };
}

/** Desglosa el IGV cuando el monto ingresado ya incluye el 18%. */
export function extractIgv(totalAmount: number): IgvBreakdown {
	const total = round2(Math.max(0, Number.isFinite(totalAmount) ? totalAmount : 0));
	const base = round2(total / (1 + IGV_RATE));
	const igv = round2(total - base);
	return { base, igv, total };
}

/** Calcula el IGV según el modo elegido. */
export function calculateIgv(amount: number, mode: IgvMode): IgvBreakdown {
	return mode === "add" ? addIgv(amount) : extractIgv(amount);
}

export interface DetractionConcept {
	id: string;
	/** Nombre del bien o servicio en el catálogo del SPOT. */
	label: string;
	/** Etiqueta corta para resúmenes y tarjetas. */
	shortLabel: string;
	category: "Servicios" | "Arrendamientos" | "Transporte";
	/** Tasa expresada como decimal: 0.12 = 12%. */
	rate: number;
	/** Importe mínimo en soles a partir del cual corresponde detraer (exclusive). */
	minimum: number;
	description: string;
}

/**
 * Catálogo referencial de operaciones sujetas al SPOT.
 * Tasas y mínimos según el Anexo 2 de la R.S. 183-2004/SUNAT y modificatorias.
 * Verifica siempre el código SPOT vigente antes de declarar.
 */
export const DETRACTION_CONCEPTS: readonly DetractionConcept[] = [
	{
		id: "servicios-generales",
		label: "Demás servicios gravados con el IGV",
		shortLabel: "Servicios generales",
		category: "Servicios",
		rate: 0.12,
		minimum: 700,
		description:
			"Servicios generales sujetos al SPOT, distintos de los incluidos en otras categorías del catálogo.",
	},
	{
		id: "intermediacion-laboral",
		label: "Intermediación laboral y tercerización",
		shortLabel: "Intermediación laboral",
		category: "Servicios",
		rate: 0.12,
		minimum: 700,
		description: "Servicios de intermediación laboral y tercerización de personas naturales.",
	},
	{
		id: "mantenimiento-muebles",
		label: "Mantenimiento y reparación de bienes muebles",
		shortLabel: "Mantenimiento de bienes muebles",
		category: "Servicios",
		rate: 0.12,
		minimum: 700,
		description: "Servicios de mantenimiento y reparación de bienes muebles.",
	},
	{
		id: "arrendamiento-muebles",
		label: "Arrendamiento de bienes muebles",
		shortLabel: "Arrendamiento de muebles",
		category: "Arrendamientos",
		rate: 0.1,
		minimum: 700,
		description: "Arrendamiento de bienes muebles, incluido el leasing de bienes muebles.",
	},
	{
		id: "arrendamiento-inmuebles",
		label: "Arrendamiento de bienes inmuebles",
		shortLabel: "Arrendamiento de inmuebles",
		category: "Arrendamientos",
		rate: 0.05,
		minimum: 700,
		description: "Arrendamiento de bienes inmuebles, incluido el leasing de inmuebles.",
	},
	{
		id: "transporte-terrestre",
		label: "Transporte de bienes por vía terrestre",
		shortLabel: "Transporte terrestre de bienes",
		category: "Transporte",
		rate: 0.04,
		minimum: 400,
		description: "Servicio de transporte de bienes por vía terrestre, sea público o privado.",
	},
	{
		id: "movimiento-carga",
		label: "Movimiento de carga",
		shortLabel: "Movimiento de carga",
		category: "Transporte",
		rate: 0.04,
		minimum: 400,
		description: "Servicios de movimiento de carga, incluidos carga y descarga.",
	},
] as const;

/** Busca un concepto del catálogo por su id; si no existe, devuelve servicios generales. */
export function getDetractionConcept(id: string): DetractionConcept {
	return DETRACTION_CONCEPTS.find((concept) => concept.id === id) ?? DETRACTION_CONCEPTS[0];
}

export interface DetractionBreakdown {
	concept: DetractionConcept;
	/** Importe total de la operación (incluye IGV). */
	total: number;
	/** Indica si la operación supera el mínimo y le corresponde detracción. */
	applies: boolean;
	/** Monto a depositar en la cuenta del proveedor en el Banco de la Nación. */
	deposit: number;
	/** Monto neto a pagar directamente al proveedor. */
	net: number;
}

/**
 * Calcula la detracción sobre el importe total de la operación (incluido IGV).
 * Si el total es menor o igual al mínimo del concepto, no corresponde detraer.
 */
export function calculateDetraction(totalAmount: number, concept: DetractionConcept): DetractionBreakdown {
	const total = round2(Math.max(0, Number.isFinite(totalAmount) ? totalAmount : 0));
	const applies = total > concept.minimum;
	const deposit = applies ? round2(total * concept.rate) : 0;
	const net = round2(total - deposit);

	return { concept, total, applies, deposit, net };
}

/** Porcentaje listo para mostrar: 0.12 -> "12%". */
export function formatRate(rate: number): string {
	const percent = Math.round(rate * 10000) / 100;
	return `${percent}%`;
}
