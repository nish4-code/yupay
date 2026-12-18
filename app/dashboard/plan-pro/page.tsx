import type { Metadata } from "next";
import Link from "next/link";
import {
	BookOpen,
	Clock3,
	FileSpreadsheet,
	Landmark,
	Layers,
	ShieldCheck,
} from "lucide-react";
import DashboardPageHeader from "@/components/dashboard/PageHeader";

export const metadata: Metadata = {
	title: "Plan Pro",
};

const PLANNED_FEATURES = [
	{
		icon: Landmark,
		title: "Conciliación de detracciones",
		description: "Cruza tus comprobantes con los depósitos del SPOT y detecta diferencias.",
	},
	{
		icon: FileSpreadsheet,
		title: "Plantillas para libros de compras y ventas",
		description: "Exporta formatos de trabajo listos para revisar y conciliar.",
	},
	{
		icon: Layers,
		title: "Lotes más grandes y multiperiodo",
		description: "Procesa cientos de XML y compara varios meses en un mismo panel.",
	},
	{
		icon: BookOpen,
		title: "Reportes para tu contador",
		description: "Resúmenes claros por proveedor, periodo y tipo de comprobante.",
	},
];

export default function PlanProPage() {
	return (
		<div>
			<DashboardPageHeader
				title="Plan Pro"
				description="Herramientas pensadas para estudios contables y equipos que cierran libros cada mes."
			/>

			<div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
				<section className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#0F172A_0%,#172554_58%,#1E40AF_100%)] p-6 text-white shadow-float sm:p-8">
					<div className="ledger-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
					<div className="relative">
						<span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
							<Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
							En construcción
						</span>
						<h2 className="mt-5 max-w-lg text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
							Más automatización para tu cierre mensual.
						</h2>
						<p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/85">
							Estamos diseñando el Plan Pro para equipos que procesan más comprobantes y necesitan
							reportes listos para revisar. Mientras tanto, todas las herramientas actuales son
							gratuitas y funcionan en tu navegador.
						</p>
						<div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
							<Link
								href="/dashboard"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center rounded-lg bg-white px-4 text-sm font-medium text-brand transition-colors hover:bg-blue-50"
							>
								Volver al resumen
							</Link>
							<Link
								href="/dashboard/lote"
								className="inline-flex h-10 whitespace-nowrap items-center justify-center rounded-lg border border-white/20 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
							>
								Probar XML a Excel
							</Link>
						</div>
					</div>
				</section>

				<section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
					<h2 className="text-sm font-semibold text-ink">Lo que estamos explorando</h2>
					<ul className="mt-4 space-y-4">
						{PLANNED_FEATURES.map((feature) => {
							const Icon = feature.icon;
							return (
								<li key={feature.title} className="flex items-start gap-3">
									<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
										<Icon className="h-4 w-4" aria-hidden="true" />
									</span>
									<div>
										<p className="text-sm font-medium leading-6 text-ink">{feature.title}</p>
										<p className="text-xs leading-5 text-slate-500">{feature.description}</p>
									</div>
								</li>
							);
						})}
					</ul>
					<p className="mt-5 border-t border-slate-100 pt-4 text-[11px] leading-5 text-slate-500">
						Las funciones del Plan Pro son preliminares y pueden cambiar antes del lanzamiento.
					</p>
				</section>
			</div>

			<div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
				<div className="flex items-start gap-3">
					<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-mint-dark">
						<ShieldCheck className="h-4 w-4" aria-hidden="true" />
					</span>
					<div>
						<h2 className="text-sm font-semibold text-ink">Hoy, todo lo que ves es gratis</h2>
						<p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
							No pedimos tarjeta ni registro. Tus archivos se procesan en tu navegador y el
							historial se guarda solo en este dispositivo.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
