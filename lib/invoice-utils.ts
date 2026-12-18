import { formatDate, formatDayMonth } from "@/lib/format";
import { round2 } from "@/lib/tax-utils";
import { INVOICE_KINDS, INVOICE_KIND_INFO, type InvoiceKind, type ParsedInvoice } from "@/lib/xml-parser";

export type InvoiceTypeFilter = "todos" | InvoiceKind;

export interface InvoiceSummary {
	count: number;
	facturas: number;
	boletas: number;
	/** Cantidad de documentos por tipo (incluye notas y guías). */
	byKind: Record<InvoiceKind, number>;
	basePen: number;
	igvPen: number;
	totalPen: number;
	averageTicketPen: number;
	foreignCount: number;
	missingExchangeRateCount: number;
	/** Operaciones exoneradas, convertidas a soles. */
	exoneradoPen: number;
	inafectoPen: number;
	exportacionPen: number;
	gratuitoPen: number;
	iscPen: number;
	icbperPen: number;
	/** Comprobantes sujetos a detracción y monto total a depositar (PEN). */
	detraccionCount: number;
	detraccionPen: number;
	retencionCount: number;
	retencionPen: number;
}

/** Suma los importes en soles de un conjunto de comprobantes. */
export function summarizeInvoices(invoices: ParsedInvoice[]): InvoiceSummary {
	const byKind = Object.fromEntries(INVOICE_KINDS.map((kind) => [kind, 0])) as Record<InvoiceKind, number>;
	let basePen = 0;
	let igvPen = 0;
	let totalPen = 0;
	let foreignCount = 0;
	let missingExchangeRateCount = 0;
	const extra = {
		exoneradoPen: 0,
		inafectoPen: 0,
		exportacionPen: 0,
		gratuitoPen: 0,
		iscPen: 0,
		icbperPen: 0,
		detraccionCount: 0,
		detraccionPen: 0,
		retencionCount: 0,
		retencionPen: 0,
	};

	for (const invoice of invoices) {
		const rate = invoice.tipoCambio ?? 1;
		extra.exoneradoPen += (invoice.exonerado ?? 0) * rate;
		extra.inafectoPen += (invoice.inafecto ?? 0) * rate;
		extra.exportacionPen += (invoice.exportacion ?? 0) * rate;
		extra.gratuitoPen += (invoice.gratuito ?? 0) * rate;
		extra.iscPen += (invoice.isc ?? 0) * rate;
		extra.icbperPen += (invoice.icbper ?? 0) * rate;
		if (invoice.detraccion) {
			extra.detraccionCount += 1;
			extra.detraccionPen += invoice.detraccion.monto * rate;
		}
		if (invoice.retencion) {
			extra.retencionCount += 1;
			extra.retencionPen += invoice.retencion.monto * rate;
		}

		byKind[invoice.tipo] += 1;

		basePen += invoice.subtotalPen;
		igvPen += invoice.igvPen;
		totalPen += invoice.totalPen;

		if (invoice.moneda !== "PEN") {
			foreignCount += 1;
			if (invoice.tipoCambio === null) missingExchangeRateCount += 1;
		}
	}

	const count = invoices.length;
	return {
		count,
		facturas: byKind.factura,
		boletas: byKind.boleta,
		byKind,
		basePen: round2(basePen),
		igvPen: round2(igvPen),
		totalPen: round2(totalPen),
		averageTicketPen: count > 0 ? round2(totalPen / count) : 0,
		foreignCount,
		missingExchangeRateCount,
		exoneradoPen: round2(extra.exoneradoPen),
		inafectoPen: round2(extra.inafectoPen),
		exportacionPen: round2(extra.exportacionPen),
		gratuitoPen: round2(extra.gratuitoPen),
		iscPen: round2(extra.iscPen),
		icbperPen: round2(extra.icbperPen),
		detraccionCount: extra.detraccionCount,
		detraccionPen: round2(extra.detraccionPen),
		retencionCount: extra.retencionCount,
		retencionPen: round2(extra.retencionPen),
	};
}

/** "3 facturas · 2 boletas · 1 nota de crédito", omitiendo los tipos que están en cero. */
export function formatInvoiceMix(summary: Pick<InvoiceSummary, "byKind">): string {
	const parts = INVOICE_KINDS.filter((kind) => summary.byKind[kind] > 0).map((kind) => {
		const count = summary.byKind[kind];
		const info = INVOICE_KIND_INFO[kind];
		return `${count} ${count === 1 ? info.singular : info.plural}`;
	});
	return parts.length > 0 ? parts.join(" · ") : "Sin comprobantes";
}

/** Etiquetas cortas de condiciones especiales del comprobante (exonerada, detracción, etc.). */
export function invoiceTags(invoice: ParsedInvoice): string[] {
	const tags: string[] = [];
	if (invoice.exonerado) tags.push("Exonerado");
	if (invoice.inafecto) tags.push("Inafecto");
	if (invoice.exportacion) tags.push("Exportación");
	if (invoice.gratuito) tags.push("Gratuito");
	if (invoice.isc) tags.push("ISC");
	if (invoice.icbper) tags.push("ICBPER");
	if (invoice.detraccion) {
		tags.push(
			invoice.detraccion.porcentaje ? `Detracción ${invoice.detraccion.porcentaje}%` : "Detracción",
		);
	}
	if (invoice.retencion) tags.push("Retención");
	return tags;
}

/** Clases de color para la etiqueta de cada tipo de documento. */
export function kindBadgeClass(kind: InvoiceKind): string {
	switch (kind) {
		case "factura":
			return "bg-blue-50 text-brand";
		case "boleta":
			return "bg-emerald-50 text-mint-dark";
		case "nota-credito":
			return "bg-rose-50 text-rose-700";
		case "nota-debito":
			return "bg-amber-50 text-amber-700";
		case "gre-remitente":
			return "bg-violet-50 text-violet-700";
		case "gre-transportista":
			return "bg-slate-100 text-slate-700";
	}
}

export interface ChartDatum {
	key: string;
	label: string;
	fullLabel: string;
	base: number;
	igv: number;
}

export type ChartGrouping = "date" | "provider";

function shortProviderName(name: string): string {
	const cleaned = name
		.replace(/\s+(S\.?A\.?C\.?|E\.?I\.?R\.?L\.?|S\.?R\.?L\.?|S\.?A\.?A\.?|S\.?A\.?)\s*$/i, "")
		.trim();
	const words = cleaned.split(/\s+/).filter(Boolean);
	if (words.length === 0) return name;

	let candidate = words.slice(0, 2).join(" ");
	if (words.length >= 3 && candidate.length < 10) {
		candidate = words.slice(0, 3).join(" ");
	}
	return candidate.length > 22 ? `${candidate.slice(0, 21).trimEnd()}…` : candidate;
}

const MAX_PROVIDER_BARS = 7;

/**
 * Prepara los datos del gráfico "Base imponible vs. IGV".
 * - date: agrupa por fecha de emisión (orden ascendente).
 * - provider: agrupa por emisor (orden descendente por base) y junta los menores en "Otros".
 */
export function buildChartData(invoices: ParsedInvoice[], grouping: ChartGrouping): ChartDatum[] {
	if (grouping === "date") {
		const map = new Map<string, ChartDatum>();
		for (const invoice of invoices) {
			const dateKey = invoice.fechaEmision || "sin-fecha";
			const current = map.get(dateKey) ?? {
				key: dateKey,
				label: invoice.fechaEmision ? formatDayMonth(invoice.fechaEmision) : "Sin fecha",
				fullLabel: invoice.fechaEmision ? formatDate(invoice.fechaEmision) : "Sin fecha",
				base: 0,
				igv: 0,
			};
			current.base += invoice.subtotalPen;
			current.igv += invoice.igvPen;
			map.set(dateKey, current);
		}

		return Array.from(map.values())
			.sort((a, b) => a.key.localeCompare(b.key))
			.map((datum) => ({ ...datum, base: round2(datum.base), igv: round2(datum.igv) }));
	}

	const map = new Map<string, ChartDatum & { count: number }>();
	for (const invoice of invoices) {
		const key = `${invoice.rucEmisor}-${invoice.razonSocial}`;
		const current = map.get(key) ?? {
			key,
			label: shortProviderName(invoice.razonSocial),
			fullLabel: invoice.razonSocial,
			base: 0,
			igv: 0,
			count: 0,
		};
		current.base += invoice.subtotalPen;
		current.igv += invoice.igvPen;
		current.count += 1;
		map.set(key, current);
	}

	const sorted = Array.from(map.values()).sort((a, b) => b.base - a.base);
	const visible = sorted.slice(0, MAX_PROVIDER_BARS);
	const rest = sorted.slice(MAX_PROVIDER_BARS);

	if (rest.length > 0) {
		const other = rest.reduce(
			(acc, item) => ({
				key: "otros",
				label: "Otros",
				fullLabel: `${rest.length} proveedores más`,
				base: acc.base + item.base,
				igv: acc.igv + item.igv,
				count: acc.count + item.count,
			}),
			{ key: "otros", label: "Otros", fullLabel: "", base: 0, igv: 0, count: 0 },
		);
		visible.push(other);
	}

	return visible.map(({ count: _count, ...datum }) => ({
		...datum,
		base: round2(datum.base),
		igv: round2(datum.igv),
	}));
}

/** Filtra comprobantes por tipo y texto libre (RUC, razón social, serie-número o tipo). */
export function filterInvoices(
	invoices: ParsedInvoice[],
	query: string,
	type: InvoiceTypeFilter,
): ParsedInvoice[] {
	const normalizedQuery = query.trim().toLowerCase();
	return invoices.filter((invoice) => {
		if (type !== "todos" && invoice.tipo !== type) return false;
		if (!normalizedQuery) return true;

		const haystack = [
			invoice.serieNumero,
			invoice.rucEmisor,
			invoice.razonSocial,
			invoice.tipoLabel,
			invoice.moneda,
			invoice.fechaEmision,
			invoice.sourceFile ?? "",
		]
			.join(" ")
			.toLowerCase();

		return haystack.includes(normalizedQuery);
	});
}
