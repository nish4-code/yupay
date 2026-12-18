import type { Metadata } from "next";
import Link from "next/link";
import {
	ArrowRight,
	Check,
	CloudUpload,
	FileCode,
	FileSpreadsheet,
	History,
	LockKeyhole,
	ShieldCheck,
	Table2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import SeoFaqSchema from "@/components/SeoFaqSchema";
import ToolGuideSection from "@/components/ToolGuideSection";
import { XML_TO_EXCEL_GUIDE } from "@/lib/tool-guides";
import ToolHero from "@/components/tools/ToolHero";
import XmlToExcelTool from "@/components/tools/XmlToExcelTool";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const PAGE_PATH = "/herramientas/xml-a-excel";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Convertir XML de SUNAT a Excel (UBL 2.1)";
const DESCRIPTION =
	"Convierte facturas y boletas electrónicas XML de SUNAT a Excel en segundos. RUC, razón social, serie, base imponible, IGV y total. Gratis y sin subir archivos a ningún servidor.";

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

interface Feature {
	icon: LucideIcon;
	title: string;
	description: string;
}

const FEATURES: Feature[] = [
	{
		icon: Table2,
		title: "Una fila por comprobante",
		description:
			"Fecha, RUC, razón social, serie-número, moneda, subtotal, IGV y total, con filtros y montos numéricos listos para sumar.",
	},
	{
		icon: CloudUpload,
		title: "Lotes por arrastre",
		description:
			"Arrastra varios XML a la vez o elige un lote de ejemplo para probar la herramienta antes de subir los tuyos.",
	},
	{
		icon: ShieldCheck,
		title: "Sin cuentas ni servidores",
		description:
			"El parseo y la generación del archivo .xlsx ocurren en tu dispositivo. No necesitas registrarte para empezar.",
	},
	{
		icon: History,
		title: "Del Excel al Dashboard",
		description:
			"Guarda el lote en este navegador para ver total facturado, IGV, base imponible y comparativas por fecha o proveedor.",
	},
];

export default function XmlToExcelPage() {
	return (
		<>
			<SeoFaqSchema
				faqs={[]}
				breadcrumbs={[
					{ name: "Inicio", url: SITE_URL },
					{ name: "XML a Excel", url: PAGE_URL },
				]}
				application={{
					name: "Yupay — Convertir XML de SUNAT a Excel",
					description: DESCRIPTION,
					url: PAGE_URL,
					featureList: [
						"Conversión de facturas y boletas UBL 2.1 a Excel (.xlsx)",
						"Procesamiento de lotes de archivos XML",
						"Cálculo de base imponible, IGV y total",
						"Exportación a Excel con hoja de resumen",
					],
				}}
			/>

			<ToolHero
				breadcrumbLabel="XML a Excel"
				icon={FileSpreadsheet}
				title="Convierte tus XML de SUNAT a Excel"
				description="Sube tus facturas y boletas electrónicas UBL 2.1 y descarga una hoja ordenada con emisor, serie, base imponible, IGV y total. Todo el proceso ocurre en tu navegador."
			/>

			<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
				<XmlToExcelTool />
				<AdBanner className="mt-8" />

				<section className="mt-14" aria-labelledby="que-incluye">
					<div className="max-w-2xl">
						<h2
							id="que-incluye"
							className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl"
						>
							Un Excel listo para revisar y sumar
						</h2>
						<p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
							Yupay extrae los datos que necesitas para conciliar compras, ventas o gastos sin
							abrir cada XML uno por uno.
						</p>
					</div>

					<div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{FEATURES.map((feature) => {
							const Icon = feature.icon;
							return (
								<div
									key={feature.title}
									className="rounded-2xl border border-slate-200 bg-white p-5"
								>
									<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
										<Icon className="h-[18px] w-[18px]" aria-hidden="true" />
									</span>
									<h3 className="mt-4 text-sm font-semibold text-ink">{feature.title}</h3>
									<p className="mt-1.5 text-sm leading-6 text-slate-600">
										{feature.description}
									</p>
								</div>
							);
						})}
					</div>
				</section>

				<section className="mt-12 grid gap-4 lg:grid-cols-2" aria-label="Formato y privacidad">
					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<div className="flex items-center gap-2.5">
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
								<FileCode className="h-4 w-4" aria-hidden="true" />
							</span>
							<h2 className="text-base font-semibold text-ink">Qué XML puede leer</h2>
						</div>
						<ul className="mt-5 space-y-3">
							{[
								"Facturas (01), boletas (03), notas de crédito (07), notas de débito (08) y GRE (09 y 31) en UBL 2.1.",
								"Comprobantes en soles (PEN) o en moneda extranjera como dólares (USD).",
								"Archivos de hasta 5 MB cada uno; puedes procesar varios en un mismo lote.",
								"Otros documentos UBL, como notas de crédito, se rechazan con un mensaje claro.",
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

					<div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
						<div className="flex items-center gap-2.5">
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-soft text-mint-dark">
								<LockKeyhole className="h-4 w-4" aria-hidden="true" />
							</span>
							<h2 className="text-base font-semibold text-ink">Privacidad en cada paso</h2>
						</div>
						<p className="mt-4 text-sm leading-6 text-slate-600">
							No hay un servidor de Yupay que reciba tus XML. La lectura de los archivos, el
							cálculo de los importes y la creación del Excel ocurren en tu navegador; los
							archivos solo salen de tu equipo cuando tú descargas el resultado.
						</p>
						<p className="mt-3 text-sm leading-6 text-slate-600">
							Si decides guardar el lote, se almacena únicamente en este navegador. Puedes
							eliminarlo por completo desde el Historial del Dashboard.
						</p>
						<Link
							href="/#privacidad"
							className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-2 transition-colors hover:text-blue-900 hover:underline"
						>
							Conocer cómo protegemos tus datos
							<ArrowRight className="h-4 w-4" aria-hidden="true" />
						</Link>
					</div>
				</section>

				<ToolGuideSection guide={XML_TO_EXCEL_GUIDE} />
			</div>
		</>
	);
}
