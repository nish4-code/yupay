import {
	BadgePercent,
	Calculator,
	Coins,
	FileSpreadsheet,
	History,
	LayoutDashboard,
	Sparkles,
	Wallet,
} from "lucide-react";
import { YupayMark } from "@/components/brand/YupayLogo";
import { formatSoles } from "@/lib/format";
import { SAMPLE_PREVIEW_TOTALS } from "@/lib/sample-xml";

const CHART_GROUPS = [
	{ label: "08 nov", base: 4500, igv: 810 },
	{ label: "21 nov", base: 620, igv: 111.6 },
	{ label: "04 dic", base: 3750, igv: 675 },
	{ label: "15 dic", base: 3760, igv: 676.8 },
];

const MAX_BASE = Math.max(...CHART_GROUPS.map((group) => group.base));

const MINI_SIDEBAR = [LayoutDashboard, FileSpreadsheet, Calculator, History, Sparkles];

/** Vista previa estática del Dashboard para la landing (sin JavaScript). */
export default function DashboardPreview() {
	return (
		<div
			role="img"
			aria-label="Vista previa del Dashboard de Yupay: total facturado de S/ 14,903.40, IGV de S/ 2,273.40, base imponible de S/ 12,630.00 en 6 comprobantes y un gráfico de base imponible versus IGV."
			className="relative mx-auto w-full max-w-[700px]"
		>
			<div
				aria-hidden="true"
				className="overflow-hidden rounded-2xl border border-slate-200 bg-canvas shadow-float"
			>
				<div className="flex">
					<div className="hidden w-12 shrink-0 flex-col items-center gap-2 border-r border-slate-200 bg-white py-3.5 sm:flex">
						<YupayMark className="h-8 w-8" />
						<span className="mt-3 h-px w-6 bg-slate-200" />
						{MINI_SIDEBAR.map((Icon, index) => (
							<span
								key={index}
								className={
									index === 0
										? "flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand"
										: "flex h-8 w-8 items-center justify-center rounded-lg text-slate-400"
								}
							>
								<Icon className="h-4 w-4" />
							</span>
						))}
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
							<div>
								<p className="text-[13px] font-semibold tracking-[-0.015em] text-ink">
									Resumen de comprobantes
								</p>
								<p className="mt-0.5 text-[10px] text-slate-500">
									6 comprobantes · importes en soles (PEN)
								</p>
							</div>
							<span className="hidden items-center gap-1.5 rounded-lg bg-brand px-2.5 py-1.5 text-[10px] font-medium text-white sm:inline-flex">
								<FileSpreadsheet className="h-3 w-3" />
								Exportar
							</span>
						</div>

						<div className="p-3.5 sm:p-4">
							<div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
								<div className="rounded-xl bg-[linear-gradient(135deg,#1E3A8A_0%,#1E40AF_65%,#2563EB_100%)] p-3 text-white">
									<div className="flex items-center justify-between">
										<p className="text-[10px] font-medium text-blue-100">Total facturado</p>
										<Wallet className="h-3.5 w-3.5 text-blue-100" />
									</div>
									<p className="tabular mt-2 text-[13px] font-semibold tracking-[-0.02em]">
										{formatSoles(SAMPLE_PREVIEW_TOTALS.totalPen)}
									</p>
								</div>
								<div className="rounded-xl border border-slate-200 bg-white p-3">
									<div className="flex items-center justify-between">
										<p className="text-[10px] font-medium text-slate-500">IGV total (18%)</p>
										<BadgePercent className="h-3.5 w-3.5 text-mint-dark" />
									</div>
									<p className="tabular mt-2 text-[13px] font-semibold tracking-[-0.02em] text-mint-dark">
										{formatSoles(SAMPLE_PREVIEW_TOTALS.igvPen)}
									</p>
								</div>
								<div className="rounded-xl border border-slate-200 bg-white p-3">
									<div className="flex items-center justify-between">
										<p className="text-[10px] font-medium text-slate-500">Base imponible</p>
										<Coins className="h-3.5 w-3.5 text-brand" />
									</div>
									<p className="tabular mt-2 text-[13px] font-semibold tracking-[-0.02em] text-ink">
										{formatSoles(SAMPLE_PREVIEW_TOTALS.basePen)}
									</p>
								</div>
								<div className="rounded-xl border border-slate-200 bg-white p-3">
									<div className="flex items-center justify-between">
										<p className="text-[10px] font-medium text-slate-500">Comprobantes</p>
										<FileSpreadsheet className="h-3.5 w-3.5 text-slate-500" />
									</div>
									<p className="tabular mt-2 text-[13px] font-semibold tracking-[-0.02em] text-ink">
										{SAMPLE_PREVIEW_TOTALS.count}
									</p>
								</div>
							</div>

							<div className="mt-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<p className="text-[11px] font-semibold text-ink">Base imponible vs. IGV</p>
									<div className="flex items-center gap-3 text-[9px] font-medium text-slate-500">
										<span className="inline-flex items-center gap-1">
											<span className="h-2 w-2 rounded-sm bg-brand" />
											Base imponible
										</span>
										<span className="inline-flex items-center gap-1">
											<span className="h-2 w-2 rounded-sm bg-mint" />
											IGV
										</span>
									</div>
								</div>

								<div className="relative mt-4 h-32 sm:h-36">
									<div className="pointer-events-none absolute inset-x-0 top-0 flex h-full flex-col justify-between">
										{[0, 1, 2, 3].map((line) => (
											<div key={line} className="border-t border-dashed border-slate-200" />
										))}
									</div>

									<div className="relative flex h-full items-stretch gap-3 sm:gap-6">
										{CHART_GROUPS.map((group) => (
											<div key={group.label} className="flex min-w-0 flex-1 flex-col justify-end">
												<div className="flex h-full items-end justify-center gap-1.5 sm:gap-2">
													<div
														className="w-4 rounded-t bg-brand sm:w-5"
														style={{ height: `${(group.base / MAX_BASE) * 100}%` }}
													/>
													<div
														className="w-4 rounded-t bg-mint sm:w-5"
														style={{ height: `${(group.igv / MAX_BASE) * 100}%` }}
													/>
												</div>
											</div>
										))}
									</div>
								</div>
								<div className="mt-1.5 flex gap-3 sm:gap-6">
									{CHART_GROUPS.map((group) => (
										<p key={group.label} className="flex-1 text-center text-[9px] text-slate-500">
											{group.label}
										</p>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
