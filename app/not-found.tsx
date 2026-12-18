import Link from "next/link";
import { ArrowLeft, FileQuestion, LayoutDashboard } from "lucide-react";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

export default function NotFound() {
	return (
		<div className="flex min-h-screen flex-col">
			<SiteHeader />
			<main id="contenido" className="relative isolate flex flex-1 items-center overflow-hidden bg-white">
				<div
					className="ledger-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)]"
					aria-hidden="true"
				/>
				<div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
					<div className="max-w-xl">
						<span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
							<FileQuestion className="h-5 w-5" aria-hidden="true" />
						</span>
						<p className="tabular mt-6 text-sm font-medium text-brand">Error 404</p>
						<h1 className="text-balance mt-2 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl">
							No encontramos esta página
						</h1>
						<p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
							Es posible que el enlace haya cambiado o que la dirección esté incompleta. Puedes
							volver al inicio o ir directo a una de nuestras herramientas.
						</p>
						<div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
							<Link
								href="/"
								className="inline-flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
							>
								<ArrowLeft className="h-4 w-4" aria-hidden="true" />
								Volver al inicio
							</Link>
							<Link
								href="/dashboard"
								className="inline-flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
							>
								<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
								Ir al Dashboard
							</Link>
						</div>
						<ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
							<li>
								<Link
									href="/herramientas/xml-a-excel"
									className="text-brand underline-offset-2 transition-colors hover:text-blue-900 hover:underline"
								>
									XML a Excel
								</Link>
							</li>
							<li>
								<Link
									href="/herramientas/calcular-igv"
									className="text-brand underline-offset-2 transition-colors hover:text-blue-900 hover:underline"
								>
									Calcular IGV
								</Link>
							</li>
							<li>
								<Link
									href="/herramientas/calcular-detraccion"
									className="text-brand underline-offset-2 transition-colors hover:text-blue-900 hover:underline"
								>
									Calcular detracción
								</Link>
							</li>
						</ul>
					</div>
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}
