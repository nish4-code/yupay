import { parseUblInvoice } from "@/lib/xml-parser";
import { isInvoiceKind, type ParsedInvoice } from "@/lib/xml-parser";
import { SAMPLE_XML_FILES } from "@/lib/sample-xml";

export type BatchSource = "xml-a-excel" | "demo" | "dashboard";

export interface StoredBatch {
	id: string;
	/** Marca de tiempo ISO 8601 del momento en que se guardó. */
	createdAt: string;
	source: BatchSource;
	invoices: ParsedInvoice[];
}

const STORAGE_KEY = "yupay.batches.v1";
const MAX_BATCHES = 20;
const VALID_SOURCES: readonly BatchSource[] = ["xml-a-excel", "demo", "dashboard"];

export const BATCH_SOURCE_LABEL: Record<BatchSource, string> = {
	"xml-a-excel": "XML a Excel",
	demo: "Lote de ejemplo",
	dashboard: "Lote",
};

function hasStorage(): boolean {
	return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function makeBatchId(): string {
	if (typeof globalThis.crypto?.randomUUID === "function") {
		return globalThis.crypto.randomUUID();
	}
	return `batch-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStoredInvoice(value: unknown): value is ParsedInvoice {
	if (!isRecord(value)) return false;
	return (
		typeof value.id === "string" &&
		isInvoiceKind(value.tipo) &&
		typeof value.serieNumero === "string" &&
		typeof value.fechaEmision === "string" &&
		typeof value.rucEmisor === "string" &&
		typeof value.razonSocial === "string" &&
		typeof value.moneda === "string" &&
		typeof value.subtotal === "number" &&
		typeof value.igv === "number" &&
		typeof value.total === "number" &&
		typeof value.subtotalPen === "number" &&
		typeof value.igvPen === "number" &&
		typeof value.totalPen === "number"
	);
}

function parseBatches(raw: string | null): StoredBatch[] {
	if (!raw) return [];

	try {
		const parsed: unknown = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];

		return parsed.flatMap((item): StoredBatch[] => {
			if (!isRecord(item) || typeof item.id !== "string" || typeof item.createdAt !== "string") {
				return [];
			}
			if (!Array.isArray(item.invoices)) return [];

			const source = VALID_SOURCES.includes(item.source as BatchSource)
				? (item.source as BatchSource)
				: "xml-a-excel";
			const invoices = item.invoices.filter(isStoredInvoice);

			return [{ id: item.id, createdAt: item.createdAt, source, invoices }];
		});
	} catch {
		return [];
	}
}

/** Devuelve los lotes guardados en este navegador, del más reciente al más antiguo. */
export function getBatches(): StoredBatch[] {
	if (!hasStorage()) return [];
	try {
		return parseBatches(window.localStorage.getItem(STORAGE_KEY));
	} catch {
		return [];
	}
}

function writeBatches(batches: StoredBatch[]): boolean {
	if (!hasStorage()) return false;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(batches));
		return true;
	} catch {
		return false;
	}
}

/**
 * Guarda un lote en el historial local. Devuelve el lote creado o null si
 * el almacenamiento no está disponible o se quedó sin espacio.
 */
export function saveBatch(invoices: ParsedInvoice[], source: BatchSource = "xml-a-excel"): StoredBatch | null {
	if (!hasStorage() || invoices.length === 0) return null;

	const batch: StoredBatch = {
		id: makeBatchId(),
		createdAt: new Date().toISOString(),
		source,
		invoices: invoices.map((invoice) => ({ ...invoice })),
	};

	let next = [batch, ...getBatches()].slice(0, MAX_BATCHES);

	// Si el almacenamiento está lleno, vamos descartando los lotes más antiguos
	// hasta que el lote nuevo entre. Solo falla si ni siquiera entra solo.
	while (next.length > 0) {
		if (writeBatches(next)) return batch;
		if (next.length === 1) break;
		next = next.slice(0, -1);
	}

	return null;
}

/** Elimina un lote por id y devuelve la lista actualizada. */
export function deleteBatch(id: string): StoredBatch[] {
	const next = getBatches().filter((batch) => batch.id !== id);
	writeBatches(next);
	return next;
}

/** Borra todo el historial de este navegador. */
export function clearBatches(): void {
	if (!hasStorage()) return;
	try {
		window.localStorage.removeItem(STORAGE_KEY);
	} catch {
		// Sin acceso al almacenamiento: no hay nada que borrar.
	}
}

/** Une los comprobantes de todos los lotes guardados. */
export function getAllInvoices(batches: StoredBatch[] = getBatches()): ParsedInvoice[] {
	return batches.flatMap((batch) => batch.invoices);
}

/** Parsea el lote de ejemplo y lo guarda como un lote más del historial. */
export function saveSampleBatch(source: BatchSource = "demo"): StoredBatch | null {
	const invoices: ParsedInvoice[] = [];

	for (const file of SAMPLE_XML_FILES) {
		try {
			invoices.push(parseUblInvoice(file.xml, file.name));
		} catch {
			// El lote de ejemplo siempre debe ser válido; si un archivo falla, se omite.
		}
	}

	if (invoices.length === 0) return null;
	return saveBatch(invoices, source);
}
