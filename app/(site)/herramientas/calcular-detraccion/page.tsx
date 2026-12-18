import type { Metadata } from "next";
import Link from "next/link";
import {
	ArrowRight,
	BadgePercent,
	Check,
	FileSpreadsheet,
	Info,
	Landmark,
	ShieldCheck,
} from "lucide-react";
import FaqList from "@/components/FaqList";
import SeoFaqSchema, { type FaqItem } from "@/components/SeoFaqSchema";
import DetraccionCalculator from "@/components/tools/DetraccionCalculator";
import ToolHero from "@/components/tools/ToolHero";
import { formatSoles } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { DETRACTION_CONCEPTS, formatRate } from "@/lib/tax-utils";

const PAGE_PATH = "/herramientas/calcular-detraccion";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Calcular detracción";
const DESCRIPTION =
	"Calcula la detracción de una operación en Perú según el tipo de servicio: porcentaje a depositar en el Banco de la Nación y neto a pagar al proveedor. Cálculo referencial gratis y local.";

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

const FAQS: readonly FaqItem[] = [
	{
		question: "¿Qué es una detracción?",
		answer:
			"Es un porcentaje del importe total de una operación (IGV incluido) que el comprador separa y deposita en la cuenta de detracciones del proveedor en el Banco de la Nación. El comprador paga al proveedor solo el neto. El proveedor usa esos fondos para pagar sus obligaciones tributarias.",
	},
	{
		question: "¿Sobre qué monto se calcula la detracción?",
		answer:
			"La detracción se aplica sobre el importe total de la operación, incluido el IGV. No se calcula sobre la base imponible. Por ejemplo, por un servicio de S/ 2,360.00 (con IGV) la detracción del 12% es S/ 283.20.",
	},
	{
		question: "¿Cuándo no corresponde detracción?",
		answer:
			"Para los conceptos incluidos en esta calculadora, la detracción aplica solo cuando el importe total supera el monto mínimo: S/ 700 en los demás servicios gravados, arrendamientos y mantenimiento, y S/ 400 en transporte de bienes por vía terrestre y movimiento de carga. Si el total es igual o menor al mínimo, no se detrae.",
	},
	{
		question: "¿Cuánto deposito y cuánto pago al proveedor?",
		answer:
			"El depósito a la cuenta de detracciones del proveedor en el Banco de la Nación es la detracción calculada (total × tasa). El neto a pagar directamente al proveedor es el total menos la detracción. Ambos importes se muestran en la calculadora.",
	},
	{
		question: "¿Qué porcentaje se aplica según el servicio?",
		answer:
			"Los servicios gravados con IGV en general, la intermediación laboral y el mantenimiento de bienes muebles aplican 12%; el arrendamiento de bienes muebles, 10%; el arrendamiento de bienes inmuebles, 5%; y el transporte terrestre de bienes y el movimiento de carga, 4%. La calculadora incluye esos conceptos y tasas de referencia.",
	},
	{
		question: "¿La calculadora sirve para declarar la detracción?",
		answer:
			"No. Yupay ofrece un cálculo referencial gratuito. Antes de depositar o declarar, confirma el código SPOT vigente y la tasa aplicable a tu operación en la normativa de SUNAT y en tu banco.",
	},
];

export default function CalcularDetraccionPage() {
	return (
		<>
			<SeoFaqSchema
				faqs={FAQS}
				breadcrumbs={[
					{ name: "Inicio", url: SITE_URL },
					{ name: "Calcular detracción", url: PAGE_URL },
				]}
				application={{
					name: "Yupay — Calculadora de detracción",
					description: DESCRIPTION,
					url: PAGE_URL,
					featureList: [
						"Cálculo de detracción según tipo de servicio o bien",
						"Depósito al Banco de la Nación y neto al proveedor",
						"Aviso cuando la operación no supera el mínimo del concepto",
						"Catálogo referencial de tasas SPOT",
					],
				}}
			/>

			<ToolHero
				breadcrumbLabel="Calcular detracción"
				icon={Landmark}
				title="Calculadora de detracción"
				description="Elige el tipo de servicio o bien, ingresa el total de la factura con IGV y descubre cuánto depositar en la cuenta de detracciones del proveedor y cuánto pagarle."
			/>

			<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
				<DetraccionCalculator />

				<section className="mt-14" aria-labelledby="como-funciona-detraccion">
					<div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
						<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
							<h2
								id="como-funciona-detraccion"
								className="text-lg font-semibold tracking-[-0.02em] text-ink"
							>
								Del total de la factura al depósito
							</h2>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								La detracción no se suma al precio: se descuenta del total y se deposita en la
								cuenta de detracciones del proveedor en el Banco de la Nación.
							</p>
							<ol className="mt-5 space-y-4">
								{[
									{
										title: "Toma el total de la operación con IGV",
										description: "Es el importe final de la factura, no la base imponible.",
									},
									{
										title: "Verifica si supera el mínimo del concepto",
										description:
											"Si el total es igual o menor al mínimo, no corresponde detracción.",
									},
									{
										title: "Aplica la tasa del servicio o bien",
										description:
											"El resultado es el monto a depositar en la cuenta de detracciones del proveedor.",
									},
									{
										title: "Paga al proveedor el neto",
										description:
											"Neto = total de la operación − detracción depositada en el Banco de la Nación.",
									},
								].map((step, index) => (
									<li key={step.title} className="flex items-start gap-3.5">
										<span className="tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
											{index + 1}
										</span>
										<div>
											<p className="text-sm font-medium text-ink">{step.title}</p>
											<p className="mt-0.5 text-sm leading-6 text-slate-600">
												{step.description}
											</p>
										</div>
									</li>
								))}
							</ol>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
							<h2 className="text-lg font-semibold tracking-[-0.02em] text-ink">
								Tasas y mínimos de referencia
							</h2>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Catálogo referencial del SPOT para los conceptos más comunes. Verifica el código
								SPOT vigente antes de depositar.
							</p>
							<div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
								<table className="w-full border-collapse text-left text-sm">
									<caption className="sr-only">
										Conceptos de detracción con su tasa y monto mínimo referencial
									</caption>
									<thead className="bg-slate-50 text-xs text-slate-500">
										<tr>
											<th scope="col" className="px-3.5 py-2.5 font-medium">
												Concepto
											</th>
											<th scope="col" className="px-3.5 py-2.5 text-right font-medium">
												Tasa
											</th>
											<th scope="col" className="px-3.5 py-2.5 text-right font-medium">
												Mínimo
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-slate-100">
										{DETRACTION_CONCEPTS.map((concept) => (
											<tr key={concept.id}>
												<td className="px-3.5 py-3 text-slate-700">
													<span className="block font-medium text-ink">
														{concept.shortLabel}
													</span>
													<span className="text-[11px] text-slate-500">
														{concept.category}
													</span>
												</td>
												<td className="tabular whitespace-nowrap px-3.5 py-3 text-right font-medium text-brand">
													{formatRate(concept.rate)}
												</td>
												<td className="tabular whitespace-nowrap px-3.5 py-3 text-right text-slate-600">
													{formatSoles(concept.minimum)}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
							<p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500">
								<Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
								<span>
									La detracción aplica cuando el total de la operación supera el mínimo
									indicado. Montos iguales al mínimo no están sujetos a detracción.
								</span>
							</p>
						</div>
					</div>
				</section>

				<section className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]" aria-label="Privacidad y siguientes pasos">
					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<div className="flex items-center gap-2.5">
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-soft text-mint-dark">
								<ShieldCheck className="h-4 w-4" aria-hidden="true" />
							</span>
							<h2 className="text-base font-semibold text-ink">Privacidad y uso responsable</h2>
						</div>
						<ul className="mt-5 space-y-3">
							{[
								"El cálculo se realiza en tu navegador; los montos que escribes no se envían ni se guardan.",
								"No necesitas cuenta ni registro para usar la calculadora.",
								"Las tasas y mínimos son referenciales: confirma el código SPOT y la norma vigente antes de declarar o depositar.",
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
							<h2 className="text-base font-semibold text-ink">¿Necesitas revisar tus facturas?</h2>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Convierte tus XML de SUNAT a Excel o calcula el IGV de una operación con las
								otras herramientas de Yupay.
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
								href="/herramientas/calcular-igv"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<BadgePercent className="h-4 w-4" aria-hidden="true" />
								Calcular IGV
							</Link>
						</div>
					</div>
				</section>

				<section className="mt-14" aria-labelledby="preguntas-frecuentes">
					<div className="max-w-2xl">
						<h2
							id="preguntas-frecuentes"
							className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
						>
							Preguntas frecuentes
						</h2>
						<p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
							Lo esencial sobre el cálculo de detracciones en Perú.
						</p>
					</div>
					<div className="mt-7">
						<FaqList faqs={FAQS} />
					</div>
					<p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500">
						<Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
						<span>
							Resultado referencial. Yupay no reemplaza la asesoría contable ni la normativa
							vigente de SUNAT.{" "}
							<Link
								href="/#privacidad"
								className="font-medium text-brand underline-offset-2 hover:underline"
							>
								Conoce cómo cuidamos tus datos
							</Link>
							.
						</span>
					</p>
				</section>
			</div>
		</>
	);
}
