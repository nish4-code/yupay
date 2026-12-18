import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, FileCode2, ListChecks } from "lucide-react";
import FaqList from "@/components/FaqList";
import RichText from "@/components/RichText";
import SeoFaqSchema from "@/components/SeoFaqSchema";
import type { ToolGuideContent } from "@/lib/tool-guides";

/**
 * Contenido editorial debajo de cada herramienta: qué es, paso a paso, ejemplo resuelto,
 * explicación técnica/normativa, preguntas frecuentes (con JSON-LD FAQPage) y guías relacionadas.
 */
export default function ToolGuideSection({ guide }: { guide: ToolGuideContent }) {
	const { whatIs, steps, example, technical, faqs, relatedGuides } = guide;

	return (
		<div className="mt-16 space-y-14 border-t border-slate-200 pt-14">
			<SeoFaqSchema faqs={faqs} />

			<section aria-labelledby="que-es" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
				<div>
					<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
						<BookOpen className="h-[18px] w-[18px]" aria-hidden="true" />
					</span>
					<h2 id="que-es" className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
						{whatIs.title}
					</h2>
				</div>
				<div className="space-y-4 text-[15px] leading-7 text-slate-600">
					{whatIs.paragraphs.map((paragraph) => (
						<p key={paragraph}>
							<RichText text={paragraph} />
						</p>
					))}
				</div>
			</section>

			<section aria-labelledby="paso-a-paso">
				<div className="flex items-center gap-3">
					<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
						<ListChecks className="h-[18px] w-[18px]" aria-hidden="true" />
					</span>
					<h2 id="paso-a-paso" className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
						Guía paso a paso
					</h2>
				</div>
				<ol className="mt-7 grid gap-4 md:grid-cols-2">
					{steps.map((step, index) => (
						<li key={step.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
							<span className="tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
								{index + 1}
							</span>
							<div>
								<h3 className="text-sm font-semibold text-ink">{step.title}</h3>
								<p className="mt-1 text-sm leading-6 text-slate-600">
									<RichText text={step.text} />
								</p>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section aria-labelledby="ejemplo-resuelto">
				<div className="flex items-center gap-3">
					<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-mint-dark">
						<Calculator className="h-[18px] w-[18px]" aria-hidden="true" />
					</span>
					<h2 id="ejemplo-resuelto" className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
						{example.title}
					</h2>
				</div>
				<div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
					<p className="border-b border-slate-200 bg-slate-50/70 px-5 py-4 text-sm leading-6 text-slate-600 sm:px-6">
						<RichText text={example.scenario} />
					</p>
					<table className="w-full border-collapse text-left text-sm">
						<caption className="sr-only">{example.title}</caption>
						<thead className="text-xs text-slate-500">
							<tr className="border-b border-slate-200">
								<th scope="col" className="px-5 py-3 font-medium sm:px-6">
									Paso
								</th>
								<th scope="col" className="px-3 py-3 font-medium">
									Operación
								</th>
								<th scope="col" className="px-5 py-3 text-right font-medium sm:px-6">
									Resultado
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100">
							{example.rows.map((row) => (
								<tr key={row.step}>
									<td className="px-5 py-3 font-medium text-ink sm:px-6">{row.step}</td>
									<td className="tabular px-3 py-3 text-slate-600">{row.operation}</td>
									<td className="tabular whitespace-nowrap px-5 py-3 text-right font-semibold text-ink sm:px-6">
										{row.result}
									</td>
								</tr>
							))}
						</tbody>
					</table>
					<p className="border-t border-slate-200 bg-mint-soft/50 px-5 py-4 text-sm leading-6 text-slate-700 sm:px-6">
						<RichText text={example.conclusion} />
					</p>
				</div>
			</section>

			<section aria-labelledby="explicacion-tecnica">
				<div className="flex items-center gap-3">
					<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
						<FileCode2 className="h-[18px] w-[18px]" aria-hidden="true" />
					</span>
					<h2
						id="explicacion-tecnica"
						className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
					>
						{technical.title}
					</h2>
				</div>
				<div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-slate-600">
					{technical.paragraphs.map((paragraph) => (
						<p key={paragraph}>
							<RichText text={paragraph} />
						</p>
					))}
				</div>
				<div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
					<table className="w-full min-w-[34rem] border-collapse text-left text-sm">
						<caption className="sr-only">{technical.table.caption}</caption>
						<thead className="bg-slate-50 text-xs text-slate-500">
							<tr>
								{technical.table.headers.map((header) => (
									<th key={header} scope="col" className="px-4 py-3 font-medium">
										{header}
									</th>
								))}
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100">
							{technical.table.rows.map((row) => (
								<tr key={row[0]}>
									{row.map((cell, index) => (
										<td
											key={`${row[0]}-${index}`}
											className={
												index === 0
													? "tabular px-4 py-3 font-medium text-ink"
													: "px-4 py-3 leading-6 text-slate-600"
											}
										>
											<RichText text={cell} />
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="mt-4 text-xs leading-5 text-slate-500">
					Información referencial. Yupay no es un sistema oficial de SUNAT ni reemplaza la asesoría de un
					contador público colegiado.{" "}
					<Link href="/terminos#descargo" className="font-medium text-brand hover:underline">
						Ver descargo de responsabilidad
					</Link>
					.
				</p>
			</section>

			<section aria-labelledby="preguntas-frecuentes">
				<div className="max-w-2xl">
					<h2
						id="preguntas-frecuentes"
						className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
					>
						Preguntas frecuentes
					</h2>
				</div>
				<div className="mt-7">
					<FaqList faqs={faqs} />
				</div>
			</section>

			{relatedGuides.length > 0 && (
				<section aria-labelledby="guias-relacionadas">
					<h2 id="guias-relacionadas" className="text-lg font-semibold tracking-[-0.02em] text-ink">
						Guías para profundizar
					</h2>
					<ul className="mt-4 grid gap-3 md:grid-cols-2">
						{relatedGuides.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="group flex h-full items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/30"
								>
									<span>
										<span className="block text-sm font-semibold text-ink">{item.title}</span>
										<span className="mt-1 block text-sm leading-6 text-slate-600">{item.description}</span>
									</span>
									<ArrowRight
										className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
										aria-hidden="true"
									/>
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}
		</div>
	);
}
