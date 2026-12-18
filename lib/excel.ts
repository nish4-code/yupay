import { todayStamp } from "@/lib/format";
import { summarizeInvoices } from "@/lib/invoice-utils";
import { INVOICE_KINDS, INVOICE_KIND_INFO, type ParsedInvoice } from "@/lib/xml-parser";

interface NumericCell {
	v?: unknown;
	t?: string;
	z?: string;
}

/**
 * Genera y descarga un libro .xlsx con los comprobantes procesados.
 * Usa SheetJS de forma diferida para no cargar la librería hasta que hace falta.
 */
export async function exportInvoicesToExcel(
	invoices: ParsedInvoice[],
	fileBaseName = "yupay-comprobantes",
): Promise<void> {
	if (invoices.length === 0) {
		throw new Error("No hay comprobantes para exportar.");
	}

	const XLSX = await import("xlsx");

	const rows = invoices.map((invoice) => ({
		Fecha: invoice.fechaEmision,
		Tipo: invoice.tipoLabel,
		Serie: invoice.serie,
		Número: invoice.numero,
		"Serie-Número": invoice.serieNumero,
		"RUC Emisor": invoice.rucEmisor,
		"Razón Social": invoice.razonSocial,
		Moneda: invoice.moneda,
		"Base Imponible": invoice.subtotal,
		IGV: invoice.igv,
		Total: invoice.total,
		"Total en PEN": invoice.totalPen,
		Exonerado: invoice.exonerado ?? 0,
		Inafecto: invoice.inafecto ?? 0,
		Exportación: invoice.exportacion ?? 0,
		Gratuito: invoice.gratuito ?? 0,
		ISC: invoice.isc ?? 0,
		ICBPER: invoice.icbper ?? 0,
		"Detracción %": invoice.detraccion?.porcentaje ?? "",
		"Detracción Monto": invoice.detraccion?.monto ?? 0,
		"Detracción Código": invoice.detraccion?.codigoBien ?? "",
		"Retención Monto": invoice.retencion?.monto ?? 0,
		Archivo: invoice.sourceFile ?? "",
	}));

	const headers = Object.keys(rows[0]);
	const currencyHeaders = new Set([
		"Base Imponible",
		"IGV",
		"Total",
		"Total en PEN",
		"Exonerado",
		"Inafecto",
		"Exportación",
		"Gratuito",
		"ISC",
		"ICBPER",
		"Detracción Monto",
		"Retención Monto",
	]);
	const widths: Record<string, number> = {
		Fecha: 12,
		Tipo: 18,
		Serie: 8,
		Número: 10,
		"Serie-Número": 16,
		"RUC Emisor": 14,
		"Razón Social": 40,
		Moneda: 8,
		"Detracción %": 12,
		"Detracción Código": 16,
		Archivo: 46,
	};

	const sheet = XLSX.utils.json_to_sheet(rows);
	sheet["!cols"] = headers.map((header) => ({ wch: widths[header] ?? 14 }));
	sheet["!autofilter"] = { ref: `A1:${XLSX.utils.encode_col(headers.length - 1)}${rows.length + 1}` };

	// Formato numérico con separadores de miles para las columnas de importes.
	headers.forEach((header, columnIndex) => {
		if (!currencyHeaders.has(header)) return;
		const column = XLSX.utils.encode_col(columnIndex);
		for (let rowIndex = 2; rowIndex <= rows.length + 1; rowIndex += 1) {
			const cell = sheet[`${column}${rowIndex}`] as NumericCell | undefined;
			if (cell && typeof cell.v === "number") {
				cell.t = "n";
				cell.z = "#,##0.00";
			}
		}
	});

	const summary = summarizeInvoices(invoices);
	const summarySheet = XLSX.utils.aoa_to_sheet([
		["Concepto", "Valor"],
		["Total de comprobantes", summary.count],
		...INVOICE_KINDS.map((kind) => [INVOICE_KIND_INFO[kind].label, summary.byKind[kind]]),
		["Base imponible (PEN)", summary.basePen],
		["IGV (PEN)", summary.igvPen],
		["Total neto (PEN)", summary.totalPen],
		["Ticket promedio (PEN)", summary.averageTicketPen],
		["Operaciones exoneradas (PEN)", summary.exoneradoPen],
		["Operaciones inafectas (PEN)", summary.inafectoPen],
		["Exportaciones (PEN)", summary.exportacionPen],
		["Transferencias gratuitas (PEN)", summary.gratuitoPen],
		["ISC (PEN)", summary.iscPen],
		["ICBPER (PEN)", summary.icbperPen],
		["Comprobantes con detracción", summary.detraccionCount],
		["Detracciones a depositar (PEN)", summary.detraccionPen],
		["Comprobantes con retención", summary.retencionCount],
		["Retenciones (PEN)", summary.retencionPen],
		["Comprobantes en moneda extranjera", summary.foreignCount],
		["Generado con Yupay", `yupay.vesla.lat · ${todayStamp()}`],
	]);
	summarySheet["!cols"] = [{ wch: 36 }, { wch: 28 }];
	for (let rowIndex = 2; rowIndex <= 40; rowIndex += 1) {
		const label = (summarySheet[`A${rowIndex}`] as NumericCell | undefined)?.v;
		const cell = summarySheet[`B${rowIndex}`] as NumericCell | undefined;
		if (typeof label !== "string" || !cell || typeof cell.v !== "number") continue;
		cell.t = "n";
		if (label.includes("(PEN)")) cell.z = "#,##0.00";
	}

	const workbook = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(workbook, sheet, "Comprobantes");
	XLSX.utils.book_append_sheet(workbook, summarySheet, "Resumen");

	const safeBase =
		fileBaseName
			.normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.replace(/[^a-zA-Z0-9-_]+/g, "-")
			.replace(/-+/g, "-")
			.replace(/^-|-$/g, "")
			.slice(0, 60) || "yupay-comprobantes";

	XLSX.writeFile(workbook, `${safeBase}-${todayStamp()}.xlsx`, { compression: true });
}
