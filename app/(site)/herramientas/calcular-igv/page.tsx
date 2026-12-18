import type { Metadata } from "next";
import Link from "next/link";
import {
	ArrowRight,
	BadgePercent,
	Check,
	FileSpreadsheet,
	Landmark,
	LockKeyhole,
	ShieldCheck,
} from "lucide-react";
import AdBanner from "@/components/AdBanner";
import SeoFaqSchema from "@/components/SeoFaqSchema";
import ToolGuideSection from "@/components/ToolGuideSection";
import IgvCalculator from "@/components/tools/IgvCalculator";
import { IGV_GUIDE } from "@/lib/tool-guides";
import ToolHero from "@/components/tools/ToolHero";
import { formatSoles } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { addIgv, extractIgv, IGV_PERCENT } from "@/lib/tax-utils";

const PAGE_PATH = "/herramientas/calcular-igv";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Calcular IGV (18%)";
const DESCRIPTION =
	"Calcula el IGV al 18% al instante: agrega el IGV a una base imponible o desglosa el IGV de un total. Revisa base, IGV y total y copia el resultado. Gratis y sin registro.";

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: {
		canonical: PAGE_PATH,
	},
	openGraph: {
		type: "website",
		locale: "es_PE",
		url: PAGE_PATH,
		siteName: SITE_NAME,
		title: `${TITLE} | Yupay`,
		description: DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: `${TITLE} | Yupay`,
		description: DESCRIPTION,
	},
};

const EXAMPLES = [
	{ label: "Servicio profesional", amount: 1500, mode: "add" as const },
	{ label: "Producto con IGV incluido", amount: 590, mode: "extract" as const },
	{ label: "Factura mensual", amount: 4200, mode: "add" as const },
];

export default function CalcularIgvPage() {
	return (
		<>
			<SeoFaqSchema
				faqs={[]}
				breadcrumbs={[
					{ name: "Inicio", url: SITE_URL },
					{ name: "Calcular IGV", url: PAGE_URL },
				]}
				application={{
					name: "Yupay — Calculadora de IGV",
					description: DESCRIPTION,
					url: PAGE_URL,
					featureList: [
						"Agregar IGV (18%) a una base imponible",
						"Desglosar IGV de un importe total",
						"Desglose de base imponible, IGV y total",
						"Copiar el resultado con un clic",
					],
				}}
			/>

			<ToolHero
				breadcrumbLabel="Calcular IGV"
				icon={BadgePercent}
				title="Calculadora de IGV (18%)"
				description="Agrega el IGV a tu base imponible o desglosarlo de un total con IGV incluido. Revisa el desglose completo, copia el resultado y sigue trabajando."
			/>

			<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
				<IgvCalculator />
				<AdBanner className="mt-8" />

				<section className="mt-14 grid gap-4 lg:grid-cols-[1fr_1fr]" aria-labelledby="formulas-igv">
					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<h2 id="formulas-igv" className="text-lg font-semibold tracking-[-0.02em] text-ink">
							Cómo se calcula el IGV
						</h2>
						<p className="mt-2 text-sm leading-6 text-slate-600">
							La tasa general del IGV en Perú es {IGV_PERCENT}%. Solo necesitas una de estas dos
							fórmulas según lo que tengas a la mano.
						</p>

						<div className="mt-5 space-y-3">
							<div className="rounded-xl border border-blue-100 bg-brand-soft/60 p-4">
								<p className="text-xs font-semibold text-brand">Si tienes la base imponible</p>
								<p className="tabular mt-1.5 text-sm font-medium text-ink">
									IGV = Base × 0.18
								</p>
								<p className="tabular text-sm font-medium text-ink">
									Total = Base + IGV
								</p>
							</div>
							<div className="rounded-xl border border-emerald-100 bg-mint-soft/60 p-4">
								<p className="text-xs font-semibold text-mint-dark">
									Si tienes el total con IGV incluido
								</p>
								<p className="tabular mt-1.5 text-sm font-medium text-ink">
									Base = Total ÷ 1.18
								</p>
								<p className="tabular text-sm font-medium text-ink">IGV = Total − Base</p>
							</div>
						</div>
					</div>

					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<h2 className="text-lg font-semibold tracking-[-0.02em] text-ink">
							Ejemplos rápidos
						</h2>
						<p className="mt-2 text-sm leading-6 text-slate-600">
							Un vistazo a casos comunes con la tasa general del {IGV_PERCENT}%.
						</p>

						<div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
							<table className="w-full border-collapse text-left text-sm">
								<caption className="sr-only">
									Ejemplos de cálculo de IGV con la tasa general del {IGV_PERCENT}%
								</caption>
								<thead className="bg-slate-50 text-xs text-slate-500">
									<tr>
										<th scope="col" className="px-3.5 py-2.5 font-medium">
											Caso
										</th>
										<th scope="col" className="px-3.5 py-2.5 font-medium">
											Monto
										</th>
										<th scope="col" className="px-3.5 py-2.5 text-right font-medium">
											IGV
										</th>
										<th scope="col" className="px-3.5 py-2.5 text-right font-medium">
											Total
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-slate-100">
									{EXAMPLES.map((example) => {
										const result =
											example.mode === "add"
												? addIgv(example.amount)
												: extractIgv(example.amount);
										return (
											<tr key={example.label}>
												<td className="px-3.5 py-3 text-slate-700">
													<span className="block font-medium text-ink">{example.label}</span>
													<span className="text-[11px] text-slate-500">
														{example.mode === "add" ? "Base imponible" : "Total con IGV"}
													</span>
												</td>
												<td className="tabular whitespace-nowrap px-3.5 py-3 text-slate-700">
													{formatSoles(example.amount)}
												</td>
												<td className="tabular whitespace-nowrap px-3.5 py-3 text-right text-slate-700">
													{formatSoles(result.igv)}
												</td>
												<td className="tabular whitespace-nowrap px-3.5 py-3 text-right font-semibold text-mint-dark">
													{formatSoles(result.total)}
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
						<p className="mt-3 text-xs leading-5 text-slate-500">
							En el segundo ejemplo el monto ya incluye IGV, por eso el total coincide con el
							monto ingresado.
						</p>
					</div>
				</section>

				<section className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]" aria-label="Privacidad y siguientes pasos">
					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<div className="flex items-center gap-2.5">
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-soft text-mint-dark">
								<ShieldCheck className="h-4 w-4" aria-hidden="true" />
							</span>
							<h2 className="text-base font-semibold text-ink">Cálculo local y sin registro</h2>
						</div>
						<ul className="mt-5 space-y-3">
							{[
								"El cálculo se ejecuta en tu navegador; los montos que escribes no se envían a ningún servidor.",
								"No necesitas crear una cuenta ni dejar tu correo para usar la calculadora.",
								"El resultado es referencial y usa la tasa general del 18%; verifica tu caso si aplica una tasa distinta o una exoneración.",
							].map((item) => (
								<li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
									<span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint-soft text-mint-dark">
										<Check className="h-2.5 w-2.5" aria-hidden="true" />
									</span>
									{item}
								</li>
							))}
						</ul>
					</div>

					<div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<div>
							<h2 className="text-base font-semibold text-ink">Sigue con tus comprobantes</h2>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Si ya tienes los XML de SUNAT, conviértelos a Excel o calcula la detracción de
								una operación de servicios.
							</p>
						</div>
						<div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
							<Link
								href="/herramientas/xml-a-excel"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
							>
								<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
								XML a Excel
							</Link>
							<Link
								href="/herramientas/calcular-detraccion"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<Landmark className="h-4 w-4" aria-hidden="true" />
								Calcular detracción
							</Link>
						</div>
					</div>
				</section>

				<ToolGuideSection guide={IGV_GUIDE} />
			</div>
		</>
	);
}
