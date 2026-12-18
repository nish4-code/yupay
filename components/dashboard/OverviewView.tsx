"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
	BadgePercent,
	Check,
	CloudUpload,
	Coins,
	FileSpreadsheet,
	Loader2,
	Search,
	ShieldCheck,
	Sparkles,
	TriangleAlert,
	Wallet,
	X,
} from "lucide-react";
import InvoiceTags from "@/components/InvoiceTags";
import DashboardPageHeader from "@/components/dashboard/PageHeader";
import {
	buildChartData,
	filterInvoices,
	formatInvoiceMix,
	kindBadgeClass,
	summarizeInvoices,
	type ChartGrouping,
	type InvoiceTypeFilter,
} from "@/lib/invoice-utils";
import { exportInvoicesToExcel } from "@/lib/excel";
import { INVOICE_KINDS, INVOICE_KIND_INFO } from "@/lib/xml-parser";
import { formatAmount, formatSoles } from "@/lib/format";
import { getAllInvoices, getBatches, saveSampleBatch, type StoredBatch } from "@/lib/storage";
import { cn } from "@/lib/utils";
import type { ParsedInvoice } from "@/lib/xml-parser";

const TaxChart = dynamic(() => import("@/components/dashboard/TaxChart"), {
	ssr: false,
	loading: () => <div className="h-[300px] w-full animate-pulse rounded-xl bg-slate-100 sm:h-[320px]" />,
});

const TYPE_FILTERS: { value: InvoiceTypeFilter; label: string }[] = [
	{ value: "todos", label: "Todos" },
	...INVOICE_KINDS.map((kind) => ({
		value: kind as InvoiceTypeFilter,
		label: INVOICE_KIND_INFO[kind].shortLabel,
	})),
];

const EMPTY_FEATURES = [
	"Total facturado, IGV y base imponible",
	"Gráfico por fecha o por proveedor",
	"Tabla con búsqueda y filtros por tipo",
	"Exportación directa a Excel (.xlsx)",
];

function sortByDateDescending(invoices: ParsedInvoice[]): ParsedInvoice[] {
	return [...invoices].sort(
		(a, b) => b.fechaEmision.localeCompare(a.fechaEmision) || b.serieNumero.localeCompare(a.serieNumero),
	);
}

export default function OverviewView() {
	const [batches, setBatches] = useState<StoredBatch[] | null>(null);
	const [grouping, setGrouping] = useState<ChartGrouping>("date");
	const [query, setQuery] = useState("");
	const [typeFilter, setTypeFilter] = useState<InvoiceTypeFilter>("todos");
	const [isExporting, setIsExporting] = useState(false);
	const [actionError, setActionError] = useState<string | null>(null);

	useEffect(() => {
		setBatches(getBatches());
	}, []);

	const invoices = useMemo(() => (batches ? getAllInvoices(batches) : []), [batches]);
	const summary = useMemo(() => summarizeInvoices(invoices), [invoices]);
	const chartData = useMemo(() => buildChartData(invoices, grouping), [invoices, grouping]);
	const filteredInvoices = useMemo(
		() => sortByDateDescending(filterInvoices(invoices, query, typeFilter)),
		[invoices, query, typeFilter],
	);

	const hasForeignCurrency = summary.foreignCount > 0;
	const hasMissingRate = summary.missingExchangeRateCount > 0;
	const hasActiveFilters = query.trim().length > 0 || typeFilter !== "todos";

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

	function clearFilters() {
		setQuery("");
		setTypeFilter("todos");
	}

	async function handleExport() {
		if (filteredInvoices.length === 0 || isExporting) return;
		setIsExporting(true);
		setActionError(null);
		try {
			await exportInvoicesToExcel(filteredInvoices, "yupay-resumen");
		} catch {
			setActionError("No se pudo generar el archivo Excel. Inténtalo de nuevo.");
		} finally {
			setIsExporting(false);
		}
	}

	if (batches === null) {
		return (
			<div aria-busy="true" aria-label="Cargando resumen">
				<div className="h-8 w-60 animate-pulse rounded-lg bg-slate-200" />
				<div className="mt-2.5 h-4 w-96 max-w-full animate-pulse rounded bg-slate-200/70" />
				<div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
					{[0, 1, 2, 3].map((item) => (
						<div
							key={item}
							className="h-[132px] animate-pulse rounded-2xl border border-slate-200 bg-white"
						/>
					))}
				</div>
				<div className="mt-4 h-[380px] animate-pulse rounded-2xl border border-slate-200 bg-white" />
			</div>
		);
	}

	if (invoices.length === 0) {
		return (
			<div>
				<DashboardPageHeader
					title="Resumen de comprobantes"
					description="Una vista clara de lo que facturas: total, IGV, base imponible y detalle por comprobante."
				/>

				<div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel">
					<div className="grid lg:grid-cols-[1.2fr_0.8fr]">
						<div className="p-6 sm:p-10">
							<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
								<FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
							</div>
							<h2 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">
								Tu resumen empieza con un XML
							</h2>
							<p className="mt-2.5 max-w-xl text-sm leading-6 text-slate-600">
								Sube tus facturas y boletas o prueba con un lote de ejemplo. Aquí verás el total
								facturado, el IGV, la base imponible y el detalle de cada comprobante.
							</p>

							{actionError && (
								<div
									role="alert"
									className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
								>
									<TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
									<p>{actionError}</p>
								</div>
							)}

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
								El lote de ejemplo tiene 6 comprobantes y se guarda solo en este navegador.
							</p>
						</div>

						<div className="relative hidden overflow-hidden border-l border-slate-200 bg-slate-50 lg:block">
							<div className="ledger-grid absolute inset-0 opacity-70" aria-hidden="true" />
							<div className="relative flex h-full items-center p-8">
								<div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-panel">
									<p className="text-xs font-semibold text-ink">Lo que verás en el resumen</p>
									<ul className="mt-3.5 space-y-3">
										{EMPTY_FEATURES.map((feature) => (
											<li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600">
												<span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint-soft text-mint-dark">
													<Check className="h-2.5 w-2.5" aria-hidden="true" />
												</span>
												{feature}
											</li>
										))}
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div>
			<DashboardPageHeader
				title="Resumen de comprobantes"
				description={`${summary.count} ${summary.count === 1 ? "comprobante" : "comprobantes"} en ${batches.length} ${batches.length === 1 ? "lote guardado" : "lotes guardados"} · importes convertidos a soles (PEN).`}
				actions={
					<Link
						href="/dashboard/lote"
						className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
					>
						<CloudUpload className="h-4 w-4" aria-hidden="true" />
						Agregar XML
					</Link>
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

			<div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#1E3A8A_0%,#1E40AF_55%,#2563EB_100%)] p-5 text-white shadow-float">
					<div className="ledger-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
					<div className="relative">
						<div className="flex items-start justify-between gap-3">
							<p className="text-sm font-medium text-blue-100">Total facturado</p>
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
								<Wallet className="h-4 w-4" aria-hidden="true" />
							</span>
						</div>
						<p className="tabular mt-3 text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold leading-tight tracking-[-0.035em]">
							{formatSoles(summary.totalPen)}
						</p>
						<p className="mt-2 text-xs text-blue-100/85">Equivalente en soles (PEN)</p>
					</div>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="flex items-start justify-between gap-3">
						<p className="text-sm font-medium text-slate-500">IGV total (18%)</p>
						<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-soft text-mint-dark">
							<BadgePercent className="h-4 w-4" aria-hidden="true" />
						</span>
					</div>
					<p className="tabular mt-3 text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold leading-tight tracking-[-0.035em] text-mint-dark">
						{formatSoles(summary.igvPen)}
					</p>
					<p className="mt-2 text-xs text-slate-500">IGV de los comprobantes guardados</p>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="flex items-start justify-between gap-3">
						<p className="text-sm font-medium text-slate-500">Base imponible</p>
						<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
							<Coins className="h-4 w-4" aria-hidden="true" />
						</span>
					</div>
					<p className="tabular mt-3 text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">
						{formatSoles(summary.basePen)}
					</p>
					<p className="mt-2 text-xs text-slate-500">Monto gravado antes del IGV</p>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="flex items-start justify-between gap-3">
						<p className="text-sm font-medium text-slate-500">Comprobantes</p>
						<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
							<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
						</span>
					</div>
					<p className="tabular mt-3 text-[clamp(1.4rem,2.1vw,1.75rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">
						{summary.count}
					</p>
					<p className="mt-2 text-xs text-slate-500">{formatInvoiceMix(summary)}</p>
				</div>
			</div>

			<section
				className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"
				aria-labelledby="chart-heading"
			>
				<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
					<div>
						<h2 id="chart-heading" className="text-base font-semibold tracking-[-0.015em] text-ink">
							Base imponible vs. IGV
						</h2>
						<p className="mt-1 text-sm leading-6 text-slate-500">
							Importes en soles (PEN){" "}
							{grouping === "date"
								? "agrupados por fecha de emisión."
								: "agrupados por proveedor, de mayor a menor base."}
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-x-5 gap-y-3">
						<div className="flex items-center gap-4 text-xs font-medium text-slate-600">
							<span className="inline-flex items-center gap-1.5">
								<span className="h-2.5 w-2.5 rounded-sm bg-brand" aria-hidden="true" />
								Base imponible
							</span>
							<span className="inline-flex items-center gap-1.5">
								<span className="h-2.5 w-2.5 rounded-sm bg-mint" aria-hidden="true" />
								IGV
							</span>
						</div>

						<div
							role="group"
							aria-label="Agrupar gráfico"
							className="inline-grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
						>
							{(
								[
									{ value: "date", label: "Por fecha" },
									{ value: "provider", label: "Por proveedor" },
								] as const
							).map((option) => (
								<button
									key={option.value}
									type="button"
									aria-pressed={grouping === option.value}
									onClick={() => setGrouping(option.value)}
									className={cn(
										"h-8 shrink-0 rounded-md px-3 text-xs font-medium transition-colors",
										grouping === option.value
											? "bg-white text-ink shadow-[0_1px_3px_rgba(15,23,42,0.1)]"
											: "text-slate-600 hover:text-ink",
									)}
								>
									{option.label}
								</button>
							))}
						</div>
					</div>
				</div>

				<div className="mt-4">
					<TaxChart data={chartData} />
				</div>
			</section>

			<section
				className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white"
				aria-labelledby="invoices-heading"
			>
				<div className="flex flex-col gap-4 border-b border-slate-200 px-4 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
					<div>
						<h2 id="invoices-heading" className="text-base font-semibold tracking-[-0.015em] text-ink">
							Comprobantes
						</h2>
						<p className="mt-0.5 text-xs text-slate-500">
							{filteredInvoices.length} de {invoices.length}{" "}
							{invoices.length === 1 ? "comprobante" : "comprobantes"}
						</p>
					</div>

					<div className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center">
						<div className="relative w-full md:w-64">
							<Search
								className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
								aria-hidden="true"
							/>
							<input
								type="search"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="Buscar RUC, razón social o serie…"
								aria-label="Buscar comprobantes"
								className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-ink shadow-[0_1px_2px_rgba(15,23,42,0.03)] outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-brand focus:ring-4 focus:ring-brand/10"
							/>
						</div>

						<div
							role="group"
							aria-label="Filtrar por tipo de comprobante"
							className="scrollbar-slim inline-flex h-10 max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap rounded-lg bg-slate-100 p-1"
						>
							{TYPE_FILTERS.map((option) => (
								<button
									key={option.value}
									type="button"
									aria-pressed={typeFilter === option.value}
									onClick={() => setTypeFilter(option.value)}
									className={cn(
										"h-8 shrink-0 rounded-md px-3 text-xs font-medium transition-colors",
										typeFilter === option.value
											? "bg-white text-ink shadow-[0_1px_3px_rgba(15,23,42,0.1)]"
											: "text-slate-600 hover:text-ink",
									)}
								>
									{option.label}
								</button>
							))}
						</div>

						<button
							type="button"
							onClick={handleExport}
							disabled={filteredInvoices.length === 0 || isExporting}
							className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
						>
							{isExporting ? (
								<Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
							) : (
								<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
							)}
							{isExporting ? "Generando Excel…" : "Exportar a Excel (.xlsx)"}
						</button>
					</div>
				</div>

				{filteredInvoices.length === 0 ? (
					<div className="flex flex-col items-center justify-center px-6 py-14 text-center">
						<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
							<Search className="h-5 w-5" aria-hidden="true" />
						</div>
						<p className="mt-3 text-sm font-semibold text-ink">Sin resultados</p>
						<p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
							No hay comprobantes que coincidan con tu búsqueda o filtro actual.
						</p>
						{hasActiveFilters && (
							<button
								type="button"
								onClick={clearFilters}
								className="mt-4 inline-flex h-9 whitespace-nowrap items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<X className="h-3.5 w-3.5" aria-hidden="true" />
								Limpiar filtros
							</button>
						)}
					</div>
				) : (
					<div className="scrollbar-slim overflow-x-auto">
						<table className="w-full min-w-[1020px] border-collapse text-left text-sm">
							<caption className="sr-only">
								Comprobantes guardados con fecha, tipo, serie-número, RUC y razón social del emisor,
								moneda, subtotal, IGV y total.
							</caption>
							<thead className="bg-slate-50 text-xs text-slate-500">
								<tr>
									<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium sm:pl-6">
										Fecha
									</th>
									<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
										Tipo
									</th>
									<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
										Serie-Número
									</th>
									<th scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
										RUC Emisor
									</th>
									<th scope="col" className="px-4 py-3 font-medium">
										Razón Social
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
									<th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-medium sm:pr-6">
										Total
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-100">
								{filteredInvoices.map((invoice) => (
									<tr key={invoice.id} className="transition-colors hover:bg-slate-50/70">
										<td className="tabular whitespace-nowrap px-4 py-3 text-slate-600 sm:pl-6">
											{invoice.fechaEmision}
										</td>
										<td className="whitespace-nowrap px-4 py-3">
											<span
												className={cn(
													"inline-flex rounded-md px-2 py-0.5 text-xs font-medium",
													kindBadgeClass(invoice.tipo),
												)}
											>
												{invoice.tipoLabel}
											</span>
										</td>
										<td className="tabular whitespace-nowrap px-4 py-3 font-medium text-ink">
											{invoice.serieNumero}
											<InvoiceTags invoice={invoice} />
										</td>
										<td className="tabular whitespace-nowrap px-4 py-3 text-slate-700">
											{invoice.rucEmisor || "—"}
										</td>
										<td className="max-w-[280px] px-4 py-3 text-slate-700">
											<span className="block truncate" title={invoice.razonSocial}>
												{invoice.razonSocial}
											</span>
										</td>
										<td className="px-4 py-3 text-xs font-medium text-slate-500">
											{invoice.moneda}
										</td>
										<td className="tabular whitespace-nowrap px-4 py-3 text-right text-slate-700">
											{formatAmount(invoice.subtotal)}
										</td>
										<td className="tabular whitespace-nowrap px-4 py-3 text-right text-slate-700">
											{formatAmount(invoice.igv)}
										</td>
										<td className="tabular whitespace-nowrap px-4 py-3 pr-6 text-right font-semibold text-mint-dark">
											{formatAmount(invoice.total)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}

				{(hasForeignCurrency || hasMissingRate) && (
					<div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-xs leading-5 text-slate-500 sm:px-6">
						Los importes de la tabla están en la moneda de cada comprobante. Los KPI y el gráfico
						están en soles (PEN).{" "}
						{hasMissingRate && (
							<span className="text-amber-700">
								Algunos comprobantes en moneda extranjera no traían tipo de cambio; se sumaron
								1:1.
							</span>
						)}
					</div>
				)}

				<div className="flex flex-col gap-2 border-t border-slate-200 px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
					<span>
						Mostrando {filteredInvoices.length} de {invoices.length}{" "}
						{invoices.length === 1 ? "comprobante" : "comprobantes"}
					</span>
					<Link
						href="/dashboard/historial"
						className="w-fit font-medium text-brand underline-offset-2 transition-colors hover:text-blue-900 hover:underline"
					>
						Gestionar historial
					</Link>
				</div>
			</section>
		</div>
	);
}
