"use client";

import { useId, useState } from "react";
import { BadgePercent, Info } from "lucide-react";
import { formatSoles, parseAmountInput, sanitizeAmountInput } from "@/lib/format";
import { calculateIgv, IGV_PERCENT, type IgvMode } from "@/lib/tax-utils";
import { cn } from "@/lib/utils";
import CopyResultButton from "@/components/tools/CopyResultButton";

const MODES: { value: IgvMode; label: string; hint: string }[] = [
	{
		value: "add",
		label: "Agregar IGV",
		hint: "Tu monto es la base imponible, sin IGV.",
	},
	{
		value: "extract",
		label: "Desglosar IGV",
		hint: "Tu monto ya incluye el IGV; lo separamos.",
	},
];

export default function IgvCalculator() {
	const inputId = useId();
	const [mode, setMode] = useState<IgvMode>("add");
	const [rawAmount, setRawAmount] = useState("1000");

	const parsedAmount = parseAmountInput(rawAmount);
	const breakdown = parsedAmount === null ? null : calculateIgv(parsedAmount, mode);
	const invalid = parsedAmount === null;
	const activeMode = MODES.find((item) => item.value === mode) ?? MODES[0];

	const copyText = breakdown
		? [
				`Base imponible: ${formatSoles(breakdown.base)}`,
				`IGV (${IGV_PERCENT}%): ${formatSoles(breakdown.igv)}`,
				`Total con IGV: ${formatSoles(breakdown.total)}`,
			].join("\n")
		: "";

	return (
		<section
			className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel"
			aria-label="Calculadora de IGV"
		>
			<div className="flex flex-col gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div className="flex items-center gap-2 text-sm font-semibold text-ink">
					<BadgePercent className="h-4 w-4 text-brand" aria-hidden="true" />
					Calculadora de IGV
				</div>
				<span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
					<span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
					Tasa general {IGV_PERCENT}% · cálculo local
				</span>
			</div>

			<div className="grid lg:grid-cols-[1.05fr_0.95fr]">
				<div className="p-5 sm:p-6">
					<div
						role="group"
						aria-label="Tipo de cálculo de IGV"
						className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
					>
						{MODES.map((item) => (
							<button
								key={item.value}
								type="button"
								aria-pressed={mode === item.value}
								onClick={() => setMode(item.value)}
								className={cn(
									"h-9 rounded-md text-sm font-medium transition-colors",
									mode === item.value
										? "bg-white text-ink shadow-[0_1px_3px_rgba(15,23,42,0.1)]"
										: "text-slate-600 hover:text-ink",
								)}
							>
								{item.label}
							</button>
						))}
					</div>

					<div className="mt-6">
						<label htmlFor={inputId} className="block text-sm font-medium text-ink">
							{mode === "add" ? "Monto sin IGV (base imponible)" : "Monto total con IGV incluido"}
						</label>
						<div
							className={cn(
								"mt-2 flex h-14 items-center rounded-xl border bg-white px-4 transition-colors focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10",
								invalid && rawAmount.length > 0 ? "border-amber-300" : "border-slate-200",
							)}
						>
							<span className="text-lg font-medium text-slate-400" aria-hidden="true">
								S/
							</span>
							<input
								id={inputId}
								type="text"
								inputMode="decimal"
								autoComplete="off"
								spellCheck={false}
								placeholder="0.00"
								value={rawAmount}
								onChange={(event) => setRawAmount(sanitizeAmountInput(event.target.value))}
								aria-invalid={invalid && rawAmount.length > 0}
								aria-describedby={`${inputId}-hint`}
								className="tabular h-full w-full min-w-0 bg-transparent px-3 text-right text-2xl font-semibold tracking-[-0.02em] text-ink outline-none placeholder:text-slate-300"
							/>
						</div>
						<p id={`${inputId}-hint`} className="mt-2 text-xs leading-5 text-slate-500">
							{invalid && rawAmount.length > 0
								? "Ingresa un monto válido mayor o igual a 0."
								: activeMode.hint}
						</p>
					</div>

					<div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
						<p className="flex items-start gap-2 text-xs leading-5 text-slate-600">
							<Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
							<span>
								{mode === "add" ? (
									<>
										<strong className="font-medium text-ink">IGV = Base × 18%</strong> · Total =
										Base + IGV
									</>
								) : (
									<>
										<strong className="font-medium text-ink">Base = Total ÷ 1.18</strong> · IGV =
										Total − Base
									</>
								)}
							</span>
						</p>
					</div>
				</div>

				<div className="border-t border-slate-200 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] p-5 sm:p-6 lg:border-l lg:border-t-0">
					<div className="flex items-center justify-between gap-3">
						<h3 className="text-sm font-semibold text-ink">Desglose</h3>
						<span className="text-xs text-slate-500">Redondeo a 2 decimales</span>
					</div>

					<dl className="mt-4 space-y-3.5">
						<div className="flex items-baseline justify-between gap-4">
							<dt className="text-sm text-slate-600">Base imponible</dt>
							<dd className="tabular text-base font-medium text-ink">
								{breakdown ? formatSoles(breakdown.base) : "—"}
							</dd>
						</div>
						<div className="flex items-baseline justify-between gap-4">
							<dt className="text-sm text-slate-600">IGV ({IGV_PERCENT}%)</dt>
							<dd className="tabular text-base font-medium text-mint-dark">
								{breakdown ? formatSoles(breakdown.igv) : "—"}
							</dd>
						</div>
					</dl>

					<div className="mt-4 border-t border-slate-200 pt-4">
						<div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
							<p className="text-sm font-medium text-slate-600">Total con IGV</p>
							<p className="tabular text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-mint-dark">
								{breakdown ? formatSoles(breakdown.total) : "—"}
							</p>
						</div>
					</div>

					<CopyResultButton
						text={copyText}
						disabled={!breakdown}
						className="mt-6 w-full"
					/>
					<p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
						El resultado se copia con el formato base, IGV y total.
					</p>
				</div>
			</div>
		</section>
	);
}
