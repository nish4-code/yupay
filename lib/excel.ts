import { todayStamp } from "@/lib/format";
import { summarizeInvoices } from "@/lib/invoice-utils";
import { INVOICE_KINDS, INVOICE_KIND_INFO, type ParsedInvoice } from "@/lib/xml-parser";

interface NumericCell {
	v?: unknown;
	t?: string;
	z?: string;
}

const CURRENCY_COLUMNS = ["I", "J", "K", "L"];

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
		Archivo: invoice.sourceFile ?? "",
	}));

	const sheet = XLSX.utils.json_to_sheet(rows);
	sheet["!cols"] = [
		{ wch: 12 },
		{ wch: 9 },
		{ wch: 8 },
		{ wch: 10 },
		{ wch: 16 },
		{ wch: 14 },
		{ wch: 40 },
		{ wch: 8 },
		{ wch: 16 },
		{ wch: 13 },
		{ wch: 14 },
		{ wch: 14 },
		{ wch: 46 },
	];
	sheet["!autofilter"] = { ref: `A1:M${rows.length + 1}` };

	// Formato numérico con separadores de miles para las columnas de importes.
	for (let rowIndex = 2; rowIndex <= rows.length + 1; rowIndex += 1) {
		for (const column of CURRENCY_COLUMNS) {
			const cell = sheet[`${column}${rowIndex}`] as NumericCell | undefined;
			if (cell && typeof cell.v === "number") {
				cell.t = "n";
				cell.z = "#,##0.00";
			}
		}
	}

	const summary = summarizeInvoices(invoices);
	const summarySheet = XLSX.utils.aoa_to_sheet([
		["Concepto", "Valor"],
		["Total de comprobantes", summary.count],
		...INVOICE_KINDS.map((kind) => [INVOICE_KIND_INFO[kind].label, summary.byKind[kind]]),
		["Base imponible (PEN)", summary.basePen],
		["IGV (PEN)", summary.igvPen],
		["Total neto (PEN)", summary.totalPen],
		["Ticket promedio (PEN)", summary.averageTicketPen],
		["Comprobantes en moneda extranjera", summary.foreignCount],
		["Generado con Yupay", `yupay.vesla.lat · ${todayStamp()}`],
	]);
	summarySheet["!cols"] = [{ wch: 36 }, { wch: 28 }];
	const moneyStart = 1 + INVOICE_KINDS.length;
	for (let rowIndex = 1; rowIndex <= moneyStart + 3; rowIndex += 1) {
		const cell = summarySheet[`B${rowIndex + 1}`] as NumericCell | undefined;
		if (cell && typeof cell.v === "number") {
			cell.t = "n";
			if (rowIndex > moneyStart) cell.z = "#,##0.00";
		}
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
