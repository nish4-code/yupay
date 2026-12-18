import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import LegalPage from "@/components/legal/LegalPage";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: "Guías de facturación electrónica, IGV y detracciones",
	description:
		"Guías prácticas en español para entender el XML de SUNAT, diferenciar el IGV incluido del más IGV y aplicar detracciones, con ejemplos y fórmulas.",
	path: "/guias",
});

export default function GuiasPage() {
	return (
		<LegalPage
			breadcrumbLabel="Guías"
			icon={BookOpen}
			title="Guías prácticas para tu contabilidad en Perú"
			description="Artículos cortos, con ejemplos reales y fórmulas, para entender los comprobantes electrónicos, el IGV y las detracciones sin tecnicismos."
		>
			<ul className="grid gap-4">
				{GUIDES.map((guide) => (
					<li key={guide.slug}>
						<Link
							href={`/guias/${guide.slug}`}
							className="group block rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-200 hover:bg-blue-50/20"
						>
							<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
								<span className="rounded-md bg-brand-soft px-2 py-0.5 text-brand">{guide.category}</span>
								<span className="inline-flex items-center gap-1">
									<Clock className="h-3.5 w-3.5" aria-hidden="true" />
									{guide.readingMinutes} min de lectura
								</span>
							</div>
							<h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink">{guide.title}</h2>
							<p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p>
							<span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
								Leer guía
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
							</span>
						</Link>
					</li>
				))}
			</ul>
			<AdBanner />
		</LegalPage>
	);
}
