"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
	ChevronDown,
	CloudUpload,
	Download,
	FileSpreadsheet,
	History,
	Loader2,
	ShieldCheck,
	Sparkles,
	Trash,
	TriangleAlert,
} from "lucide-react";
import InvoiceTags from "@/components/InvoiceTags";
import DashboardPageHeader from "@/components/dashboard/PageHeader";
import { exportInvoicesToExcel } from "@/lib/excel";
import { formatAmount, formatDateTime, formatSoles } from "@/lib/format";
import { formatInvoiceMix, kindBadgeClass, summarizeInvoices } from "@/lib/invoice-utils";
import {
	BATCH_SOURCE_LABEL,
	clearBatches,
	deleteBatch,
	getAllInvoices,
	getBatches,
	saveSampleBatch,
	type StoredBatch,
} from "@/lib/storage";
import { cn } from "@/lib/utils";

export default function HistoryView() {
	const [batches, setBatches] = useState<StoredBatch[] | null>(null);
	const [expandedId, setExpandedId] = useState<string | null>(null);
	const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);
	const [confirmingClear, setConfirmingClear] = useState(false);
	const [exportingId, setExportingId] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);

	useEffect(() => {
		setBatches(getBatches());
	}, []);

	const totals = useMemo(
		() => summarizeInvoices(batches ? getAllInvoices(batches) : []),
		[batches],
	);

	function handleLoadSample() {
		setActionError(null);
		const saved = saveSampleBatch("demo");
		if (!saved) {
			setActionError(
				"No se pudo guardar el lote de ejemplo en este navegador. Revisa si el almacenamiento local está disponible.",
			);
			return;
		}
		setBatches(getBatches());
	}

	function handleDelete(id: string) {
		const next = deleteBatch(id);
		setBatches(next);
		setConfirmingDeleteId(null);
		if (expandedId === id) setExpandedId(null);
	}

	function handleClearAll() {
		clearBatches();
		setBatches([]);
		setConfirmingClear(false);
		setExpandedId(null);
		setConfirmingDeleteId(null);
	}

	async function handleExport(batch: StoredBatch) {
		if (exportingId) return;
		setExportingId(batch.id);
		setActionError(null);
		try {
			await exportInvoicesToExcel(batch.invoices, "yupay-lote");
		} catch {
			setActionError("No se pudo generar el archivo Excel. Inténtalo de nuevo.");
		} finally {
			setExportingId(null);
		}
	}

	if (batches === null) {
		return (
			<div aria-busy="true" aria-label="Cargando historial">
				<div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200" />
				<div className="mt-2.5 h-4 w-80 max-w-full animate-pulse rounded bg-slate-200/70" />
				<div className="mt-6 space-y-3">
					{[0, 1].map((item) => (
						<div
							key={item}
							className="h-[104px] animate-pulse rounded-2xl border border-slate-200 bg-white"
						/>
					))}
				</div>
			</div>
		);
	}

	if (batches.length === 0) {
		return (
			<div>
				<DashboardPageHeader
					title="Historial"
					description="Lotes de comprobantes guardados en este navegador para consultar o volver a exportar."
				/>

				{actionError && (
					<div
						role="alert"
						className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
					>
						<TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
						<p>{actionError}</p>
					</div>
				)}

				<div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-panel sm:p-10">
					<div className="max-w-xl">
						<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
							<History className="h-5 w-5" aria-hidden="true" />
						</div>
						<h2 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">
							Todavía no hay lotes guardados
						</h2>
						<p className="mt-2.5 text-sm leading-6 text-slate-600">
							Cuando cargues XML y elijas “Abrir en Dashboard”, el lote quedará en este historial.
							También puedes empezar con el lote de ejemplo.
						</p>
						<div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
							<button
								type="button"
								onClick={handleLoadSample}
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
							>
								<Sparkles className="h-4 w-4" aria-hidden="true" />
								Cargar XML de ejemplo
							</button>
							<Link
								href="/dashboard/lote"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<CloudUpload className="h-4 w-4" aria-hidden="true" />
								Subir mis XML
							</Link>
						</div>
						<p className="mt-4 flex items-start gap-1.5 text-xs leading-5 text-slate-500">
							<ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-dark" aria-hidden="true" />
							Los lotes se guardan solo en este navegador; no se envían a ningún servidor.
						</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div>
			<DashboardPageHeader
				title="Historial"
				description={`${batches.length} ${batches.length === 1 ? "lote guardado" : "lotes guardados"} · ${totals.count} ${totals.count === 1 ? "comprobante" : "comprobantes"} · ${formatSoles(totals.totalPen)} en total (PEN).`}
				actions={
					confirmingClear ? (
						<div className="flex flex-wrap items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-1.5">
							<span className="px-2 text-xs font-medium text-red-800">¿Borrar todo el historial?</span>
							<button
								type="button"
								onClick={handleClearAll}
								className="h-8 rounded-lg bg-red-600 px-3 text-xs font-medium text-white transition-colors hover:bg-red-700"
							>
								Sí, borrar todo
							</button>
							<button
								type="button"
								onClick={() => setConfirmingClear(false)}
								className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
							>
								Cancelar
							</button>
						</div>
					) : (
						<>
							<button
								type="button"
								onClick={() => setConfirmingClear(true)}
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
							>
								<Trash className="h-4 w-4" aria-hidden="true" />
								Limpiar historial
							</button>
							<Link
								href="/dashboard/lote"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
							>
								<CloudUpload className="h-4 w-4" aria-hidden="true" />
								Agregar XML
							</Link>
						</>
					)
				}
			/>

			{actionError && (
				<div
					role="alert"
					className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
				>
					<TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
					<p>{actionError}</p>
				</div>
			)}

			<div className="mt-6 space-y-3">
				{batches.map((batch) => {
					const summary = summarizeInvoices(batch.invoices);
					const expanded = expandedId === batch.id;
					const exporting = exportingId === batch.id;
					const confirmingDelete = confirmingDeleteId === batch.id;

					return (
						<article
							key={batch.id}
							className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
						>
							<div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
								<div className="flex min-w-0 items-start gap-3.5">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
										<FileSpreadsheet className="h-[18px] w-[18px]" aria-hidden="true" />
									</div>
									<div className="min-w-0">
										<div className="flex flex-wrap items-center gap-2">
											<h2 className="text-sm font-semibold text-ink">
												{formatDateTime(batch.createdAt)}
											</h2>
											<span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
												{BATCH_SOURCE_LABEL[batch.source]}
											</span>
										</div>
										<p className="mt-1 text-xs text-slate-500">
											{summary.count} {summary.count === 1 ? "comprobante" : "comprobantes"} ·{" "}
											{formatInvoiceMix(summary)}
										</p>
									</div>
								</div>

								<div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 lg:justify-end">
									<div className="mr-auto lg:mr-0 lg:text-right">
										<p className="text-[11px] font-medium text-slate-500">Total en soles</p>
										<p className="tabular mt-0.5 text-base font-semibold tracking-[-0.02em] text-mint-dark">
											{formatSoles(summary.totalPen)}
										</p>
									</div>

									<div className="flex flex-wrap items-center gap-2">
										<button
											type="button"
											onClick={() => setExpandedId(expanded ? null : batch.id)}
											aria-expanded={expanded}
											aria-controls={`batch-detail-${batch.id}`}
											className="inline-flex h-9 whitespace-nowrap items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
										>
											{expanded ? "Ocultar" : "Ver comprobantes"}
											<ChevronDown
												className={cn(
													"h-3.5 w-3.5 transition-transform duration-200",
													expanded && "rotate-180",
												)}
												aria-hidden="true"
											/>
										</button>

										<button
											type="button"
											onClick={() => void handleExport(batch)}
											disabled={exporting}
											aria-label={`Exportar lote del ${formatDateTime(batch.createdAt)} a Excel`}
											title="Exportar a Excel"
											className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
										>
											{exporting ? (
												<Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
											) : (
												<Download className="h-4 w-4" aria-hidden="true" />
											)}
										</button>

										{confirmingDelete ? (
											<span className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 p-1">
												<button
													type="button"
													onClick={() => handleDelete(batch.id)}
													className="h-7 rounded-md bg-red-600 px-2.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
												>
													Eliminar
												</button>
												<button
													type="button"
													onClick={() => setConfirmingDeleteId(null)}
													className="h-7 rounded-md px-2 text-xs font-medium text-slate-600 transition-colors hover:bg-white"
												>
													Cancelar
												</button>
											</span>
										) : (
											<button
												type="button"
												onClick={() => setConfirmingDeleteId(batch.id)}
												aria-label={`Eliminar lote del ${formatDateTime(batch.createdAt)}`}
												title="Eliminar lote"
												className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
											>
												<Trash className="h-4 w-4" aria-hidden="true" />
											</button>
										)}
									</div>
								</div>
							</div>

							{expanded && (
								<div id={`batch-detail-${batch.id}`} className="border-t border-slate-200 bg-slate-50/40">
									<div className="scrollbar-slim overflow-x-auto">
										<table className="w-full min-w-[940px] border-collapse text-left text-sm">
											<caption className="sr-only">
												Comprobantes del lote guardado el {formatDateTime(batch.createdAt)}
											</caption>
											<thead className="bg-slate-50 text-xs text-slate-500">
												<tr>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 pl-6 font-medium">
														Fecha
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">
														Tipo
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">
														Serie-Número
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">
														RUC Emisor
													</th>
													<th scope="col" className="px-4 py-2.5 font-medium">
														Razón Social
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">
														Moneda
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 text-right font-medium">
														Subtotal
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 text-right font-medium">
														IGV
													</th>
													<th scope="col" className="whitespace-nowrap px-4 py-2.5 pr-6 text-right font-medium">
														Total
													</th>
												</tr>
											</thead>
											<tbody className="divide-y divide-slate-200/70 bg-white">
												{batch.invoices.map((invoice) => (
													<tr key={invoice.id}>
														<td className="tabular whitespace-nowrap px-4 py-2.5 pl-6 text-slate-600">
															{invoice.fechaEmision}
														</td>
														<td className="whitespace-nowrap px-4 py-2.5">
															<span
																className={cn(
																	"inline-flex rounded-md px-2 py-0.5 text-xs font-medium",
																	kindBadgeClass(invoice.tipo),
																)}
															>
																{invoice.tipoLabel}
															</span>
														</td>
														<td className="tabular whitespace-nowrap px-4 py-2.5 font-medium text-ink">
															{invoice.serieNumero}
															<InvoiceTags invoice={invoice} />
														</td>
														<td className="tabular whitespace-nowrap px-4 py-2.5 text-slate-700">
															{invoice.rucEmisor || "—"}
														</td>
														<td className="max-w-[250px] px-4 py-2.5 text-slate-700">
															<span className="block truncate" title={invoice.razonSocial}>
																{invoice.razonSocial}
															</span>
														</td>
														<td className="px-4 py-2.5 text-xs font-medium text-slate-500">
															{invoice.moneda}
														</td>
														<td className="tabular whitespace-nowrap px-4 py-2.5 text-right text-slate-700">
															{formatAmount(invoice.subtotal)}
														</td>
														<td className="tabular whitespace-nowrap px-4 py-2.5 text-right text-slate-700">
															{formatAmount(invoice.igv)}
														</td>
														<td className="tabular whitespace-nowrap px-4 py-2.5 pr-6 text-right font-semibold text-mint-dark">
															{formatAmount(invoice.total)}
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
							)}
						</article>
					);
				})}
			</div>

			<p className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-xs leading-5 text-slate-500">
				<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" aria-hidden="true" />
				<span>
					El historial vive solo en este navegador. Si cambias de equipo, usas otro navegador o
					borras los datos del sitio, los lotes guardados no estarán disponibles.
				</span>
			</p>
		</div>
	);
}
