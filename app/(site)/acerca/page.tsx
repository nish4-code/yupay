import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileSpreadsheet, Info, LockKeyhole, Target } from "lucide-react";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { PARENT_SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
	title: "Acerca de Yupay",
	description:
		"Yupay es un conjunto de herramientas gratuitas para contadores, pymes y freelancers en Perú: convierte XML de SUNAT a Excel y calcula IGV y detracciones, todo en tu navegador.",
	path: "/acerca",
});

const PRINCIPLES = [
	{
		icon: LockKeyhole,
		title: "Privacidad por diseño",
		text: "Tus comprobantes se procesan en tu navegador. No hay servidor que los reciba ni cuentas que crear.",
	},
	{
		icon: FileSpreadsheet,
		title: "Útil desde el primer minuto",
		text: "Herramientas directas, sin registros ni obstáculos: subes, revisas y descargas.",
	},
	{
		icon: Target,
		title: "Hecho para Perú",
		text: "Pensado para el estándar UBL 2.1 de SUNAT, el IGV del 18 % y el régimen de detracciones.",
	},
];

export default function AcercaPage() {
	return (
		<LegalPage
			breadcrumbLabel="Acerca de"
			icon={Info}
			title="Acerca de Yupay"
			description="Facilitamos el trabajo contable y de facturación electrónica en Perú con herramientas simples, gratuitas y respetuosas con tus datos."
		>
			<LegalSection title="Quiénes somos">
				<p>
					Yupay nace de una necesidad cotidiana: quienes llevan la contabilidad de una pyme, trabajan
					como freelancers o apoyan a un estudio contable reciben decenas de facturas y boletas
					electrónicas en archivos XML, y pasarlas a una hoja de cálculo suele significar horas de
					digitación manual. “Yupay” viene del quechua <em>yupay</em>, que significa contar o calcular,
					y resume lo que buscamos: que contar sea más fácil.
				</p>
				<p>
					Somos un proyecto del equipo de{" "}
					<a href={PARENT_SITE_URL} target="_blank" rel="noopener noreferrer">
						Vesla (vesla.lat)
					</a>
					, dedicado a crear software práctico para negocios en Latinoamérica.
				</p>
			</LegalSection>

			<LegalSection title="Nuestra misión">
				<p>
					Facilitar el trabajo contable y de facturación electrónica en Perú, ofreciendo utilidades
					confiables que ahorren tiempo y reduzcan errores, sin pedirte a cambio tus datos ni tu dinero
					para lo básico.
				</p>
			</LegalSection>

			<section aria-label="Principios" className="grid gap-4 sm:grid-cols-3">
				{PRINCIPLES.map((item) => (
					<div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
						<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
							<item.icon className="h-4 w-4" aria-hidden="true" />
						</span>
						<h3 className="mt-4 text-sm font-semibold text-ink">{item.title}</h3>
						<p className="mt-1.5 text-sm leading-6 text-slate-600">{item.text}</p>
					</div>
				))}
			</section>

			<LegalSection title="Qué ofrecemos">
				<ul>
					<li>
						<Link href="/herramientas/xml-a-excel">Conversor de XML de SUNAT a Excel</Link>: facturas,
						boletas, notas de crédito y débito y guías de remisión UBL 2.1, con detalle de IGV,
						exoneraciones y detracciones.
					</li>
					<li>
						<Link href="/herramientas/calcular-igv">Calculadora de IGV</Link>: agrega o desglosa el 18 %
						en segundos.
					</li>
					<li>
						<Link href="/herramientas/calcular-detraccion">Calculadora de detracciones</Link>: estima
						cuánto depositar y cuánto pagar al proveedor.
					</li>
					<li>Un Dashboard local con KPIs, gráficos e historial de los lotes que tú decidas guardar.</li>
				</ul>
			</LegalSection>

			<LegalSection title="Transparencia y límites">
				<p>
					Yupay no es un sistema oficial de SUNAT ni reemplaza a un contador público colegiado. Nuestras
					calculadoras son referenciales; revisa los{" "}
					<Link href="/terminos#descargo">términos y el descargo de responsabilidad</Link> y consulta
					siempre la normativa vigente. Mantenemos el sitio gracias a publicidad no intrusiva en las
					páginas públicas; el Dashboard se mantiene libre de anuncios.
				</p>
			</LegalSection>

			<div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h2 className="text-base font-semibold text-ink">¿Tienes una idea o encontraste un error?</h2>
					<p className="mt-1 text-sm text-slate-600">
						Nos ayuda mucho saber qué XML no se lee bien o qué herramienta te gustaría ver.
					</p>
				</div>
				<div className="flex flex-wrap gap-2.5">
					<Link
						href="/contacto"
						className="inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-blue-900"
					>
						Contáctanos
					</Link>
					<a
						href={PARENT_SITE_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-ink"
					>
						Visitar vesla.lat
						<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
					</a>
				</div>
			</div>
		</LegalPage>
	);
}
