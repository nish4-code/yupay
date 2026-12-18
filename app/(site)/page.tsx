import type { Metadata } from "next";
import Link from "next/link";
import {
	ArrowUpRight,
	Calculator,
	Check,
	FileSpreadsheet,
	HardDrive,
	Landmark,
	LayoutDashboard,
	LockKeyhole,
	ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import DashboardPreview from "@/components/landing/DashboardPreview";
import HeroLedgerPreview from "@/components/landing/HeroLedgerPreview";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const HOME_TITLE = "Yupay — Convierte XML de SUNAT a Excel y calcula impuestos";
const HOME_DESCRIPTION =
	"Convierte tus XML de SUNAT a Excel y calcula IGV y detracciones en segundos. Todo se procesa en tu navegador, sin subir archivos a ningún servidor.";

export const metadata: Metadata = {
	title: {
		absolute: HOME_TITLE,
	},
	description: HOME_DESCRIPTION,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		locale: "es_PE",
		url: "/",
		siteName: SITE_NAME,
		title: HOME_TITLE,
		description: HOME_DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: HOME_TITLE,
		description: HOME_DESCRIPTION,
	},
};

interface ToolCard {
	href: string;
	title: string;
	description: string;
	tags: string[];
	icon: LucideIcon;
}

const TOOLS: ToolCard[] = [
	{
		href: "/herramientas/xml-a-excel",
		title: "XML de SUNAT a Excel",
		description:
			"Sube tus facturas y boletas UBL 2.1 y descarga una hoja ordenada con RUC, serie, base imponible, IGV y total.",
		tags: ["Lotes .xml", "Exporta .xlsx"],
		icon: FileSpreadsheet,
	},
	{
		href: "/herramientas/calcular-igv",
		title: "Calcular IGV",
		description:
			"Agrega o desglosa el 18% en segundos. Revisa base imponible, IGV y total, con el detalle listo para copiar.",
		tags: ["Agregar IGV", "Desglosar IGV"],
		icon: Calculator,
	},
	{
		href: "/herramientas/calcular-detraccion",
		title: "Calcular detracción",
		description:
			"Estima el depósito al Banco de la Nación y el neto para tu proveedor según el tipo de servicio o bien.",
		tags: ["Servicios 12%", "Transporte 4%"],
		icon: Landmark,
	},
];

const STEPS = [
	{
		title: "Suelta tus XML",
		description:
			"Arrastra tus facturas y boletas UBL 2.1, o prueba con el lote de ejemplo. Si un archivo falla, te explicamos por qué.",
	},
	{
		title: "Revisa el resumen",
		description:
			"Yupay extrae RUC, serie, base imponible, IGV y total. Puedes descargar el Excel al instante o guardar el lote en el Dashboard.",
	},
	{
		title: "Analiza y exporta",
		description:
			"En el Dashboard ves KPIs, un gráfico por fecha o proveedor y una tabla con búsqueda y filtros lista para exportar.",
	},
];

const DASHBOARD_FEATURES = [
	"KPIs actualizados con cada lote guardado",
	"Gráfico interactivo de base imponible vs. IGV",
	"Tabla con búsqueda, filtros y exportación a Excel",
	"Historial local con opción de borrar todo",
];

const PRIVACY_POINTS = [
	{
		icon: ShieldCheck,
		title: "Sin servidores",
		description:
			"El XML se lee en tu navegador. No hay una API de Yupay que reciba tus archivos ni los almacene.",
	},
	{
		icon: LockKeyhole,
		title: "Sin cuentas para empezar",
		description:
			"No pedimos registro ni correo para usar las herramientas. Solo guardamos tu historial en el almacenamiento local de este navegador.",
	},
	{
		icon: HardDrive,
		title: "Tú decides cuándo borrar",
		description:
			"Puedes eliminar un lote o limpiar todo el historial desde el Dashboard. Al hacerlo, esos datos desaparecen de este dispositivo.",
	},
];

export default function HomePage() {
	const websiteJsonLd = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "Yupay",
		url: SITE_URL,
		description: HOME_DESCRIPTION,
		inLanguage: "es-PE",
		publisher: {
			"@type": "Organization",
			name: "Yupay",
			url: SITE_URL,
		},
	}).replace(/</g, "\\u003c");

	return (
		<div className="overflow-hidden">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
			/>

			<section className="relative isolate overflow-hidden border-b border-slate-200/80 bg-white">
				<div
					className="ledger-grid pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top_left,black_0%,transparent_65%)]"
					aria-hidden="true"
				/>
				<div
					className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-blue-100/60 blur-3xl"
					aria-hidden="true"
				/>

				<div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-24">
					<div className="animate-rise">
						<p className="inline-flex items-center gap-2.5 text-sm font-medium text-brand">
							<span className="h-px w-7 bg-brand/50" aria-hidden="true" />
							Utilidades tributarias para Perú
						</p>
						<h1 className="text-balance mt-5 text-[2.55rem] font-semibold leading-[1.04] tracking-[-0.045em] text-ink sm:text-[3.3rem] lg:text-[3.35rem]">
							Convierte tus XML de SUNAT a Excel y calcula impuestos en segundos.
						</h1>
						<p className="mt-6 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
							Sin subir archivos a ningún servidor. Tus facturas y boletas se procesan dentro de tu
							navegador, se convierten en una hoja lista para trabajar y alimentan tu panel de
							resumen.
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
							<Link
								href="/herramientas/xml-a-excel"
								className="inline-flex h-12 whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(30,64,175,0.7)] transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-bright focus-visible:ring-offset-2"
							>
								<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
								Convertir XML a Excel
							</Link>
							<Link
								href="/dashboard"
								className="inline-flex h-12 whitespace-nowrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
								Abrir Dashboard
							</Link>
						</div>

						<ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-[13px]">
							<li className="inline-flex items-center gap-1.5">
								<Check className="h-3.5 w-3.5 text-mint-dark" aria-hidden="true" />
								Sin registro para empezar
							</li>
							<li className="inline-flex items-center gap-1.5">
								<Check className="h-3.5 w-3.5 text-mint-dark" aria-hidden="true" />
								Procesamiento local
							</li>
							<li className="inline-flex items-center gap-1.5">
								<Check className="h-3.5 w-3.5 text-mint-dark" aria-hidden="true" />
								Excel (.xlsx) listo para editar
							</li>
						</ul>

						<p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
							<LockKeyhole className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
							Tus archivos no salen de este dispositivo.
						</p>
					</div>

					<div className="animate-rise-delay lg:pl-2">
						<HeroLedgerPreview />
					</div>
				</div>
			</section>

			<section id="herramientas" className="scroll-mt-20 bg-canvas py-20 sm:py-24">
				<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
						<div className="max-w-2xl">
							<p className="text-sm font-medium text-brand">Herramientas gratuitas</p>
							<h2 className="text-balance mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
								Tres utilidades para tu día tributario
							</h2>
						</div>
						<p className="max-w-md text-sm leading-6 text-slate-600">
							Empieza por lo que necesitas. No hay instalación, registro ni archivos dando vueltas
							por la nube.
						</p>
					</div>

					<div className="mt-10 grid gap-5 md:grid-cols-3">
						{TOOLS.map((tool) => {
							const Icon = tool.icon;
							return (
								<Link
									key={tool.href}
									href={tool.href}
									className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-bright focus-visible:ring-offset-2"
								>
									<div className="flex items-start justify-between gap-3">
										<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
											<Icon className="h-5 w-5" aria-hidden="true" />
										</span>
										<span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-brand">
											<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
										</span>
									</div>
									<h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
										{tool.title}
									</h3>
									<p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{tool.description}</p>
									<div className="mt-5 flex flex-wrap gap-1.5">
										{tool.tags.map((tag) => (
											<span
												key={tag}
												className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600"
											>
												{tag}
											</span>
										))}
									</div>
								</Link>
							);
						})}
					</div>
				</div>
			</section>

			<section
				id="como-funciona"
				className="scroll-mt-20 border-y border-slate-200 bg-white py-20 sm:py-24"
			>
				<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="max-w-2xl">
						<p className="text-sm font-medium text-brand">Cómo funciona</p>
						<h2 className="text-balance mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
							Del XML al Excel en tres pasos
						</h2>
						<p className="mt-4 text-base leading-7 text-slate-600">
							No necesitas configurar nada ni crear una cuenta. Abre la herramienta, trabaja con tus
							archivos y descarga.
						</p>
					</div>

					<ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
						{STEPS.map((step, index) => (
							<li key={step.title}>
								<div className="flex items-center gap-3">
									<span className="tabular flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
										0{index + 1}
									</span>
									<span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
								</div>
								<h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink">
									{step.title}
								</h3>
								<p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="bg-canvas py-20 sm:py-24">
				<div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 lg:px-8">
					<div>
						<p className="text-sm font-medium text-brand">Dashboard incluido</p>
						<h2 className="text-balance mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">
							Cierra el mes sin saltar entre archivos
						</h2>
						<p className="mt-4 text-base leading-7 text-slate-600">
							Guarda tus lotes y transforma los XML en una vista de negocio: total facturado, IGV,
							base imponible y comparativas por fecha o proveedor.
						</p>

						<ul className="mt-6 space-y-3">
							{DASHBOARD_FEATURES.map((feature) => (
								<li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
									<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-soft text-mint-dark">
										<Check className="h-3 w-3" aria-hidden="true" />
									</span>
									{feature}
								</li>
							))}
						</ul>

						<div className="mt-7">
							<Link
								href="/dashboard"
								className="inline-flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
							>
								<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
								Probar el Dashboard
							</Link>
						</div>
					</div>

					<div>
						<DashboardPreview />
					</div>
				</div>
			</section>

			<section id="privacidad" className="scroll-mt-20 bg-canvas pb-20 sm:pb-24">
				<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
						<div className="ledger-grid-dark pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
						<div
							className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-600/25 blur-3xl"
							aria-hidden="true"
						/>

						<div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
							<div>
								<p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
									<ShieldCheck className="h-4 w-4" aria-hidden="true" />
									Privacidad por diseño
								</p>
								<h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
									Tu información no sale de tu equipo.
								</h2>
								<p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
									Yupay no tiene un servidor que reciba tus XML. El parseo, los cálculos y la
									generación del Excel ocurren en tu navegador, con JavaScript del lado del
									cliente.
								</p>
								<div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
									<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
										<LockKeyhole className="h-4 w-4" aria-hidden="true" />
									</span>
									<div>
										<p className="text-xs font-semibold text-white">0 archivos enviados</p>
										<p className="mt-0.5 text-[11px] text-slate-400">Nada se sube a la nube.</p>
									</div>
								</div>
							</div>

							<ul className="divide-y divide-white/10">
								{PRIVACY_POINTS.map((point) => {
									const Icon = point.icon;
									return (
										<li key={point.title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
											<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-300">
												<Icon className="h-[18px] w-[18px]" aria-hidden="true" />
											</span>
											<div>
												<h3 className="text-sm font-semibold text-white">{point.title}</h3>
												<p className="mt-1.5 text-sm leading-6 text-slate-300">{point.description}</p>
											</div>
										</li>
									);
								})}
							</ul>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
