"use client";

import { useId, useState } from "react";
import { ChevronDown, Info, Landmark, TriangleAlert, Wallet } from "lucide-react";
import { formatSoles, parseAmountInput, sanitizeAmountInput } from "@/lib/format";
import {
	calculateDetraction,
	DETRACTION_CONCEPTS,
	formatRate,
	getDetractionConcept,
	type DetractionConcept,
} from "@/lib/tax-utils";
import { cn } from "@/lib/utils";
import CopyResultButton from "@/components/tools/CopyResultButton";

const CATEGORIES: DetractionConcept["category"][] = ["Servicios", "Arrendamientos", "Transporte"];

export default function DetraccionCalculator() {
	const selectId = useId();
	const inputId = useId();
	const [conceptId, setConceptId] = useState("servicios-generales");
	const [rawTotal, setRawTotal] = useState("2360");

	const concept = getDetractionConcept(conceptId);
	const parsedTotal = parseAmountInput(rawTotal);
	const breakdown = parsedTotal === null ? null : calculateDetraction(parsedTotal, concept);
	const invalid = parsedTotal === null;
	const belowMinimum = breakdown !== null && !breakdown.applies;
	const rateLabel = formatRate(concept.rate);

	const copyText = breakdown
		? [
				`Concepto: ${concept.label}`,
				`Total de la operación (con IGV): ${formatSoles(breakdown.total)}`,
				`Detracción (${rateLabel}): ${formatSoles(breakdown.deposit)}`,
				`Neto a pagar al proveedor: ${formatSoles(breakdown.net)}`,
				"Depósito en la cuenta de detracciones del Banco de la Nación.",
			].join("\n")
		: "";

	return (
		<section
			className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel"
			aria-label="Calculadora de detracciones"
		>
			<div className="flex flex-col gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div className="flex items-center gap-2 text-sm font-semibold text-ink">
					<Landmark className="h-4 w-4 text-brand" aria-hidden="true" />
					Calculadora de detracción
				</div>
				<span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
					<span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
					SPOT · cálculo sobre el total con IGV
				</span>
			</div>

			<div className="grid lg:grid-cols-[1.05fr_0.95fr]">
				<div className="p-5 sm:p-6">
					<div>
						<label htmlFor={selectId} className="block text-sm font-medium text-ink">
							Tipo de bien o servicio
						</label>
						<div className="relative mt-2">
							<select
								id={selectId}
								value={conceptId}
								onChange={(event) => setConceptId(event.target.value)}
								aria-describedby={`${selectId}-description`}
								className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
							>
								{CATEGORIES.map((category) => (
									<optgroup key={category} label={category}>
										{DETRACTION_CONCEPTS.filter((item) => item.category === category).map((item) => (
											<option key={item.id} value={item.id}>
												{item.label} ({formatRate(item.rate)})
											</option>
										))}
									</optgroup>
								))}
							</select>
							<ChevronDown
								className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
								aria-hidden="true"
							/>
						</div>
						<p id={`${selectId}-description`} className="mt-2 text-xs leading-5 text-slate-500">
							{concept.description}
						</p>
					</div>

					<div className="mt-6">
						<label htmlFor={inputId} className="block text-sm font-medium text-ink">
							Monto total de la factura (incluye IGV)
						</label>
						<div
							className={cn(
								"mt-2 flex h-14 items-center rounded-xl border bg-white px-4 transition-colors focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10",
								invalid && rawTotal.length > 0 ? "border-amber-300" : "border-slate-200",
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
								value={rawTotal}
								onChange={(event) => setRawTotal(sanitizeAmountInput(event.target.value))}
								aria-invalid={invalid && rawTotal.length > 0}
								aria-describedby={`${inputId}-hint`}
								className="tabular h-full w-full min-w-0 bg-transparent px-3 text-right text-2xl font-semibold tracking-[-0.02em] text-ink outline-none placeholder:text-slate-300"
							/>
						</div>
						<p id={`${inputId}-hint`} className="mt-2 text-xs leading-5 text-slate-500">
							{invalid && rawTotal.length > 0
								? "Ingresa un monto válido mayor o igual a 0."
								: "La detracción se calcula sobre el importe total de la operación, IGV incluido."}
						</p>
					</div>

					<div className="mt-5 grid grid-cols-2 gap-2.5">
						<div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
							<p className="text-[11px] font-medium text-slate-500">Tasa aplicable</p>
							<p className="tabular mt-0.5 text-lg font-semibold tracking-[-0.02em] text-ink">
								{rateLabel}
							</p>
						</div>
						<div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
							<p className="text-[11px] font-medium text-slate-500">Monto mínimo</p>
							<p className="tabular mt-0.5 text-lg font-semibold tracking-[-0.02em] text-ink">
								{formatSoles(concept.minimum)}
							</p>
						</div>
					</div>

					{belowMinimum && breakdown && (
						<div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-5 text-amber-900">
							<TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
							<p>
								<strong className="font-semibold">No corresponde detracción.</strong> El importe
								total debe superar {formatSoles(concept.minimum)} para este concepto; el neto a
								pagar es el total de la operación.
							</p>
						</div>
					)}

					{!belowMinimum && breakdown && (
						<p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
							<Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
							<span>
								El depósito se realiza en la cuenta de detracciones del proveedor en el Banco de
								la Nación. El neto se paga directamente al proveedor.
							</span>
						</p>
					)}
				</div>

				<div className="border-t border-slate-200 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] p-5 sm:p-6 lg:border-l lg:border-t-0">
					<div className="flex items-center justify-between gap-3">
						<h3 className="text-sm font-semibold text-ink">Resultado</h3>
						<span className="text-xs text-slate-500">Redondeo a 2 decimales</span>
					</div>

					<div className="mt-4 flex items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
						<p className="text-sm text-slate-600">Total de la operación</p>
						<p className="tabular text-base font-medium text-ink">
							{breakdown ? formatSoles(breakdown.total) : "—"}
						</p>
					</div>

					<div className="mt-4 grid gap-3 sm:grid-cols-2">
						<div className="rounded-xl border border-blue-100 bg-brand-soft/70 p-4">
							<div className="flex items-center gap-2 text-xs font-medium text-brand">
								<Landmark className="h-3.5 w-3.5" aria-hidden="true" />
								Depósito al Banco de la Nación
							</div>
							<p className="tabular mt-2.5 text-xl font-semibold tracking-[-0.03em] text-brand">
								{breakdown ? formatSoles(breakdown.deposit) : "—"}
							</p>
							<p className="mt-1 text-[11px] leading-5 text-slate-500">
								{breakdown && !breakdown.applies
									? "No aplica: operación menor o igual al mínimo"
									: `${rateLabel} del total de la operación`}
							</p>
						</div>

						<div className="rounded-xl border border-emerald-100 bg-mint-soft/80 p-4">
							<div className="flex items-center gap-2 text-xs font-medium text-mint-dark">
								<Wallet className="h-3.5 w-3.5" aria-hidden="true" />
								Neto al proveedor
							</div>
							<p className="tabular mt-2.5 text-xl font-semibold tracking-[-0.03em] text-mint-dark">
								{breakdown ? formatSoles(breakdown.net) : "—"}
							</p>
							<p className="mt-1 text-[11px] leading-5 text-slate-500">
								Total de la operación − detracción
							</p>
						</div>
					</div>

					<div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-3">
						<p className="text-xs leading-5 text-slate-500">
							<strong className="font-medium text-ink">Cómo se calcula:</strong>{" "}
							{breakdown && breakdown.applies
								? `${formatSoles(breakdown.total)} × ${rateLabel} = ${formatSoles(breakdown.deposit)}`
								: `La detracción aplica cuando el total supera ${formatSoles(concept.minimum)}.`}
						</p>
					</div>

					<CopyResultButton text={copyText} disabled={!breakdown} className="mt-5 w-full" />
					<p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
						Cálculo referencial. Verifica el código SPOT y las normas vigentes antes de depositar.
					</p>
				</div>
			</div>
		</section>
	);
}
