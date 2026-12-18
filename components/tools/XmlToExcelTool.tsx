"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import {
	CloudUpload,
	FileCode,
	FileSpreadsheet,
	LayoutDashboard,
	Loader2,
	ShieldCheck,
	Sparkles,
	Trash,
	TriangleAlert,
} from "lucide-react";
import InvoiceTags from "@/components/InvoiceTags";
import { exportInvoicesToExcel } from "@/lib/excel";
import { formatAmount, formatSoles } from "@/lib/format";
import { formatInvoiceMix, kindBadgeClass, summarizeInvoices } from "@/lib/invoice-utils";
import { SAMPLE_XML_FILES } from "@/lib/sample-xml";
import { saveBatch } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { parseUblInvoice } from "@/lib/xml-parser";
import type { ParsedInvoice } from "@/lib/xml-parser";

interface ToolError {
	fileName: string;
	message: string;
}

interface XmlToExcelToolProps {
	/** "dashboard" cambia el texto del botón para guardar el lote y volver al resumen. */
	variant?: "public" | "dashboard";
}

const MAX_XML_BYTES = 5 * 1024 * 1024;

function isXmlFile(file: File): boolean {
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return name.endsWith(".xml") || type === "text/xml" || type === "application/xml";
}

function readFileAsText(file: File): Promise<string> {
	return file.text();
}

export default function XmlToExcelTool({ variant = "public" }: XmlToExcelToolProps) {
	const router = useRouter();
	const inputRef = useRef<HTMLInputElement>(null);

	const [invoices, setInvoices] = useState<ParsedInvoice[]>([]);
	const [errors, setErrors] = useState<ToolError[]>([]);
	const [isDragging, setIsDragging] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);
	const [isExporting, setIsExporting] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const [actionError, setActionError] = useState<string | null>(null);

	const summary = summarizeInvoices(invoices);
	const hasData = invoices.length > 0;
	const isBusy = isProcessing || isExporting || isSaving;

	async function processFiles(fileList: FileList | File[]) {
		const files = Array.from(fileList);
		if (files.length === 0 || isProcessing) return;

		setIsProcessing(true);
		setActionError(null);

		const replacedNames = new Set(files.map((file) => file.name));
		const parsedInvoices: ParsedInvoice[] = [];
		const nextErrors: ToolError[] = [];

		for (const file of files) {
			if (!isXmlFile(file)) {
				nextErrors.push({
					fileName: file.name,
					message: "Formato no admitido. Sube archivos con extensión .xml.",
				});
				continue;
			}

			if (file.size > MAX_XML_BYTES) {
				nextErrors.push({
					fileName: file.name,
					message: "El archivo supera el límite de 5 MB. Divide el lote e inténtalo de nuevo.",
				});
				continue;
			}

			try {
				const content = await readFileAsText(file);
				parsedInvoices.push(parseUblInvoice(content, file.name));
			} catch (error) {
				nextErrors.push({
					fileName: file.name,
					message:
						error instanceof Error
							? error.message
							: "No se pudo procesar el archivo. Verifica que sea un XML UBL 2.1 válido.",
				});
			}
		}

		// Si se vuelve a subir un archivo con el mismo nombre, se reemplaza en lugar de duplicarse.
		setInvoices((previous) => [
			...previous.filter(
				(invoice) => !invoice.sourceFile || !replacedNames.has(invoice.sourceFile),
			),
			...parsedInvoices,
		]);
		setErrors((previous) => [
			...previous.filter((error) => !replacedNames.has(error.fileName)),
			...nextErrors,
		]);
		setIsProcessing(false);
	}

	function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
		const files = event.target.files;
		if (files && files.length > 0) {
			void processFiles(files);
		}
		event.target.value = "";
	}

	function handleDragOver(event: DragEvent<HTMLDivElement>) {
		event.preventDefault();
		event.dataTransfer.dropEffect = "copy";
		if (!isDragging) setIsDragging(true);
	}

	function handleDragLeave(event: DragEvent<HTMLDivElement>) {
		if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
		setIsDragging(false);
	}

	function handleDrop(event: DragEvent<HTMLDivElement>) {
		event.preventDefault();
		setIsDragging(false);
		if (event.dataTransfer.files.length > 0) {
			void processFiles(event.dataTransfer.files);
		}
	}

	function openFilePicker() {
		if (isProcessing) return;
		inputRef.current?.click();
	}

	function loadSample() {
		if (isProcessing) return;
		setActionError(null);

		const sampleInvoices: ParsedInvoice[] = [];
		const sampleErrors: ToolError[] = [];

		for (const sample of SAMPLE_XML_FILES) {
			try {
				sampleInvoices.push(parseUblInvoice(sample.xml, sample.name));
			} catch (error) {
				sampleErrors.push({
					fileName: sample.name,
					message: error instanceof Error ? error.message : "No se pudo procesar el ejemplo.",
				});
			}
		}

		setInvoices(sampleInvoices);
		setErrors(sampleErrors);
	}

	function clearBatch() {
		setInvoices([]);
		setErrors([]);
		setActionError(null);
		if (inputRef.current) inputRef.current.value = "";
	}

	async function handleExport() {
		if (!hasData || isExporting) return;
		setIsExporting(true);
		setActionError(null);
		try {
			await exportInvoicesToExcel(invoices, "yupay-comprobantes");
		} catch {
			setActionError("No se pudo generar el archivo Excel. Inténtalo de nuevo.");
		} finally {
			setIsExporting(false);
		}
	}

	function handleOpenDashboard() {
		if (!hasData || isSaving) return;
		setIsSaving(true);
		setActionError(null);

		const saved = saveBatch(invoices, variant === "dashboard" ? "dashboard" : "xml-a-excel");
		if (!saved) {
			setActionError(
				"No se pudo guardar el lote en este navegador. Revisa si el almacenamiento local está disponible o si queda espacio libre.",
			);
			setIsSaving(false);
			return;
		}

		router.push("/dashboard");
	}

	return (
		<section
			className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel"
			aria-label="Convertir XML de SUNAT a Excel"
		>
			<div className="flex flex-col gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div className="flex items-center gap-2 text-sm font-semibold text-ink">
					<FileCode className="h-4 w-4 text-brand" aria-hidden="true" />
					Lote de comprobantes
				</div>
				<div className="flex items-center gap-3 text-xs text-slate-500">
					<span className="inline-flex items-center gap-1.5">
						<ShieldCheck className="h-4 w-4 text-mint-dark" aria-hidden="true" />
						Solo en tu navegador · sin servidor
					</span>
					{isProcessing && (
						<span className="inline-flex items-center gap-1.5 font-medium text-brand">
							<Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
							Procesando…
						</span>
					)}
				</div>
			</div>

			<div className="p-4 sm:p-6">
				<div
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
					className={cn(
						"rounded-xl border border-dashed px-4 py-7 text-center transition-colors sm:px-6 sm:py-9",
						isDragging
							? "border-brand bg-blue-50/80 ring-4 ring-brand/10"
							: "border-slate-300 bg-slate-50/60",
					)}
				>
					<div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-brand shadow-sm">
						<CloudUpload className="h-5 w-5" aria-hidden="true" />
					</div>
					<p className="mt-4 text-base font-semibold tracking-[-0.01em] text-ink">
						{isDragging ? "Suelta tus XML aquí" : "Arrastra tus XML aquí"}
					</p>
					<p className="mx-auto mt-1.5 max-w-md text-sm leading-6 text-slate-500">
						Facturas, boletas, notas de crédito, notas de débito y guías de remisión (GRE) UBL 2.1. Hasta 5 MB por archivo; puedes subir varios a
						la vez.
					</p>

					<div className="mt-5 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
						<button
							type="button"
							onClick={openFilePicker}
							disabled={isProcessing}
							className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
						>
							<CloudUpload className="h-4 w-4" aria-hidden="true" />
							Elegir archivos XML
						</button>
						<button
							type="button"
							onClick={loadSample}
							disabled={isProcessing}
							className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
						>
							<Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
							Cargar XML de ejemplo
						</button>
					</div>

					<p className="mx-auto mt-4 inline-flex items-center justify-center gap-1.5 text-xs text-slate-500">
						<ShieldCheck className="h-3.5 w-3.5 shrink-0 text-mint-dark" aria-hidden="true" />
						<span>
							No guardamos tus archivos en ningún servidor; tus datos permanecen solo en tu navegador.
						</span>
					</p>

					<input
						ref={inputRef}
						type="file"
						accept=".xml,text/xml,application/xml"
						multiple
						className="sr-only"
						tabIndex={-1}
						aria-hidden="true"
						onChange={handleInputChange}
					/>
				</div>

				{actionError && (
					<div
						role="alert"
						className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
					>
						<TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
						<p>{actionError}</p>
					</div>
				)}

				{errors.length > 0 && (
					<div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70">
						<div className="flex items-center justify-between gap-3 border-b border-amber-200/80 px-4 py-3">
							<p className="flex items-center gap-2 text-sm font-semibold text-amber-900">
								<TriangleAlert className="h-4 w-4 text-amber-600" aria-hidden="true" />
								{errors.length === 1
									? "1 archivo no se pudo procesar"
									: `${errors.length} archivos no se pudieron procesar`}
							</p>
							<button
								type="button"
								onClick={() => setErrors([])}
								className="shrink-0 text-xs font-medium text-amber-800 underline decoration-amber-300 underline-offset-2 transition-colors hover:text-amber-950"
							>
								Descartar avisos
							</button>
						</div>
						<ul className="divide-y divide-amber-200/70 px-4">
							{errors.map((error, index) => (
								<li key={`${error.fileName}-${index}`} className="py-3 text-sm">
									<p className="break-all font-medium text-amber-950">{error.fileName}</p>
									<p className="mt-0.5 leading-6 text-amber-800">{error.message}</p>
								</li>
							))}
						</ul>
					</div>
				)}

				{hasData && (
					<div className="mt-6">
						<div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
							<h3 className="text-sm font-semibold text-ink">Resumen del lote</h3>
							<p className="text-xs text-slate-500">Importes convertidos a soles (PEN)</p>
						</div>
						<div className="mt-2.5 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
							<div className="bg-white px-4 py-3.5">
								<p className="text-xs font-medium text-slate-500">Comprobantes</p>
								<p className="tabular mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">
									{summary.count}
								</p>
							</div>
							<div className="bg-white px-4 py-3.5">
								<p className="text-xs font-medium text-slate-500">Base imponible</p>
								<p className="tabular mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">
									{formatSoles(summary.basePen)}
								</p>
							</div>
							<div className="bg-white px-4 py-3.5">
								<p className="text-xs font-medium text-slate-500">IGV (18%)</p>
								<p className="tabular mt-1 text-lg font-semibold tracking-[-0.02em] text-ink">
									{formatSoles(summary.igvPen)}
								</p>
							</div>
							<div className="bg-white px-4 py-3.5">
								<p className="text-xs font-medium text-slate-500">Total</p>
								<p className="tabular mt-1 text-lg font-semibold tracking-[-0.02em] text-mint-dark">
									{formatSoles(summary.totalPen)}
								</p>
							</div>
						</div>

						<div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
							<div>
								<h3 className="text-sm font-semibold text-ink">Comprobantes procesados</h3>
								<p className="mt-0.5 text-xs text-slate-500">
									{formatInvoiceMix(summary)}
								</p>
							</div>
							<div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
								<button
									type="button"
									onClick={handleExport}
									disabled={isBusy}
									className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
								>
									{isExporting ? (
										<Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
									) : (
										<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
									)}
									{isExporting ? "Generando Excel…" : "Descargar Excel (.xlsx)"}
								</button>
								<button
									type="button"
									onClick={handleOpenDashboard}
									disabled={isBusy}
									className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
								>
									{isSaving ? (
										<Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
									) : (
										<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
									)}
									{isSaving
										? "Guardando…"
										: variant === "dashboard"
											? "Guardar y ver resumen"
											: "Abrir en Dashboard"}
								</button>
							</div>
						</div>

						<div className="scrollbar-slim mt-4 max-h-[28rem] overflow-auto rounded-xl border border-slate-200">
							<table className="w-full min-w-[900px] border-collapse text-left text-sm">
								<caption className="sr-only">
									Comprobantes procesados: fecha, RUC y razón social del emisor, serie-número,
									moneda, subtotal, IGV y total.
								</caption>
								<thead className="sticky top-0 z-10 bg-slate-50 text-xs text-slate-500 shadow-[inset_0_-1px_0_#e2e8f0]">
									<tr>
										<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
											Fecha
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
											RUC Emisor
										</th>
										<th scope="col" className="px-4 py-3 font-medium">
											Razón Social
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
											Serie-Número
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
											Moneda
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-medium">
											Subtotal
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-medium">
											IGV
										</th>
										<th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-medium">
											Total
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-slate-100 bg-white">
									{invoices.map((invoice) => (
										<tr key={invoice.id} className="transition-colors hover:bg-slate-50/80">
											<td className="tabular whitespace-nowrap px-4 py-3 text-slate-600">
												{invoice.fechaEmision}
											</td>
											<td className="tabular whitespace-nowrap px-4 py-3 text-slate-700">
												{invoice.rucEmisor || "—"}
											</td>
											<td className="max-w-[260px] px-4 py-3 font-medium text-ink">
												<span className="block truncate" title={invoice.razonSocial}>
													{invoice.razonSocial}
												</span>
											</td>
											<td className="whitespace-nowrap px-4 py-3">
												<span className="tabular block font-medium text-ink">
													{invoice.serieNumero}
												</span>
												<span
													className={cn(
														"mt-0.5 inline-block rounded px-1.5 py-0.5 text-[11px] font-medium leading-4",
														kindBadgeClass(invoice.tipo),
													)}
												>
													{invoice.tipoLabel}
												</span>
												<InvoiceTags invoice={invoice} />
											</td>
											<td className="px-4 py-3 text-slate-600">{invoice.moneda}</td>
											<td className="tabular whitespace-nowrap px-4 py-3 text-right text-slate-700">
												{formatAmount(invoice.subtotal)}
											</td>
											<td className="tabular whitespace-nowrap px-4 py-3 text-right text-slate-700">
												{formatAmount(invoice.igv)}
											</td>
											<td className="tabular whitespace-nowrap px-4 py-3 text-right font-semibold text-mint-dark">
												{formatAmount(invoice.total)}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<div className="mt-3 space-y-1.5 text-xs leading-5 text-slate-500">
							<p>
								Subtotal, IGV y Total se muestran en la moneda de cada comprobante. El resumen
								superior está en soles. Los comprobantes en moneda extranjera se convierten con el
								tipo de cambio del XML; si no viene, se usa 1:1.
							</p>
							<p className="flex items-start gap-1.5 text-slate-600">
								<ShieldCheck
									className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-dark"
									aria-hidden="true"
								/>
								<span>
									Al{" "}
									{variant === "dashboard" ? "guardar el lote" : "abrir en Dashboard"}, los datos se
									almacenan únicamente en este navegador (no en nuestros servidores) y puedes
									borrarlos cuando quieras desde Historial.
								</span>
							</p>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
