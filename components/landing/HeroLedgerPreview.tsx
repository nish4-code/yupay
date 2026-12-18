import { ArrowRight, Check, FileCode, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { formatSoles } from "@/lib/format";
import { SAMPLE_PREVIEW_ROWS, SAMPLE_PREVIEW_TOTALS } from "@/lib/sample-xml";

const DISPLAY_ROWS = SAMPLE_PREVIEW_ROWS.slice(0, 5);

/** Vista previa estática del lote XML → Excel en el hero de la landing. */
export default function HeroLedgerPreview() {
	return (
		<div className="relative mx-auto w-full max-w-[540px] lg:mx-0">
			<div
				className="absolute inset-x-6 -bottom-3 top-6 -rotate-[1.3deg] rounded-2xl border border-blue-200/70 bg-blue-50/70"
				aria-hidden="true"
			/>

			<div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-float">
				<div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5">
					<div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
						<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-brand shadow-[0_1px_2px_rgba(15,23,42,0.08)] ring-1 ring-slate-200">
							<FileCode className="h-3.5 w-3.5" aria-hidden="true" />
						</span>
						<span className="inline-flex items-center gap-1.5">
							XML <ArrowRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
							<span className="text-mint-dark">Excel</span>
						</span>
					</div>
					<span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-mint-dark">
						<ShieldCheck className="h-3 w-3" aria-hidden="true" />
						100% local
					</span>
				</div>

				<div className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
					<div className="flex items-start justify-between gap-4">
						<div>
							<p className="text-xs font-medium text-slate-500">Lote de comprobantes</p>
							<p className="mt-1 text-base font-semibold tracking-[-0.02em] text-ink">
								Facturación nov – dic
							</p>
						</div>
						<span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600">
							{SAMPLE_PREVIEW_TOTALS.count} XML
						</span>
					</div>

					<div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60">
						<div className="px-3 py-3">
							<p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">Base imponible</p>
							<p className="tabular mt-1 text-xs font-semibold tracking-[-0.02em] text-ink sm:text-sm">
								{formatSoles(SAMPLE_PREVIEW_TOTALS.basePen)}
							</p>
						</div>
						<div className="px-3 py-3">
							<p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">IGV 18%</p>
							<p className="tabular mt-1 text-xs font-semibold tracking-[-0.02em] text-mint-dark sm:text-sm">
								{formatSoles(SAMPLE_PREVIEW_TOTALS.igvPen)}
							</p>
						</div>
						<div className="px-3 py-3">
							<p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">Total</p>
							<p className="tabular mt-1 text-xs font-semibold tracking-[-0.02em] text-brand sm:text-sm">
								{formatSoles(SAMPLE_PREVIEW_TOTALS.totalPen)}
							</p>
						</div>
					</div>

					<div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
						<table className="w-full table-fixed border-collapse text-left text-[11px] sm:text-xs">
							<caption className="sr-only">
								Vista previa de comprobantes procesados por Yupay
							</caption>
							<thead className="bg-slate-50 text-[10px] text-slate-500 sm:text-[11px]">
								<tr>
									<th scope="col" className="w-[15%] px-3 py-2 font-medium">
										Fecha
									</th>
									<th scope="col" className="w-[27%] px-2 py-2 font-medium">
										Comprobante
									</th>
									<th scope="col" className="px-2 py-2 font-medium">
										Emisor
									</th>
									<th scope="col" className="w-[24%] px-3 py-2 text-right font-medium">
										Total
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-100">
								{DISPLAY_ROWS.map((row) => (
									<tr key={row.documento}>
										<td className="tabular whitespace-nowrap px-3 py-2.5 text-slate-500">
											{row.fecha}
										</td>
										<td className="tabular whitespace-nowrap px-2 py-2.5 font-medium text-ink">
											{row.documento}
										</td>
										<td className="truncate px-2 py-2.5 text-slate-600" title={row.emisor}>
											{row.emisor}
										</td>
										<td className="tabular whitespace-nowrap px-3 py-2.5 text-right font-medium text-ink">
											{row.total}
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-500">
							<span className="inline-flex items-center gap-1.5">
								<Check className="h-3 w-3 text-mint-dark" aria-hidden="true" />
								{SAMPLE_PREVIEW_TOTALS.count} de {SAMPLE_PREVIEW_TOTALS.count} archivos listos
							</span>
							<span className="font-medium text-slate-600">+ 1 comprobante más</span>
						</div>
					</div>
				</div>
			</div>

			<div className="absolute -right-2 top-24 hidden items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink shadow-float sm:flex lg:-right-5">
				<span className="flex h-7 w-7 items-center justify-center rounded-lg bg-mint-soft text-mint-dark">
					<FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
				</span>
				<span>
					<span className="block leading-tight">Excel listo</span>
					<span className="block text-[10px] font-normal leading-tight text-slate-500">
						.xlsx · 2 hojas
					</span>
				</span>
			</div>
		</div>
	);
}
