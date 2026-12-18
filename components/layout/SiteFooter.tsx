import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import YupayLogo from "@/components/brand/YupayLogo";

const TOOL_LINKS = [
	{ href: "/herramientas/xml-a-excel", label: "XML de SUNAT a Excel" },
	{ href: "/herramientas/calcular-igv", label: "Calcular IGV" },
	{ href: "/herramientas/calcular-detraccion", label: "Calcular detracción" },
];

const PRODUCT_LINKS = [
	{ href: "/dashboard", label: "Dashboard" },
	{ href: "/dashboard/historial", label: "Historial" },
	{ href: "/dashboard/plan-pro", label: "Plan Pro" },
];

const COMPANY_LINKS = [
	{ href: "/guias", label: "Guías" },
	{ href: "/acerca", label: "Acerca de Yupay" },
	{ href: "/contacto", label: "Contacto" },
];

const LEGAL_LINKS = [
	{ href: "/privacidad", label: "Política de Privacidad" },
	{ href: "/terminos", label: "Términos y Condiciones" },
];

export default function SiteFooter() {
	return (
		<footer className="border-t border-slate-200 bg-white">
			<div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
				<div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
					<div className="max-w-sm">
						<Link href="/" className="inline-flex rounded-lg" aria-label="Yupay, ir al inicio">
							<YupayLogo />
						</Link>
						<p className="mt-4 text-sm leading-6 text-slate-600">
							Utilidades tributarias para negocios y contadores en Perú. Tus XML se procesan en tu
							navegador; no se suben a ningún servidor.
						</p>
						<p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-mint-dark">
							<ShieldCheck className="h-4 w-4" aria-hidden="true" />
							Procesamiento local, sin cuentas para empezar
						</p>
					</div>

					<nav aria-label="Herramientas">
						<h2 className="text-sm font-semibold text-ink">Herramientas</h2>
						<ul className="mt-4 space-y-3">
							{TOOL_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-slate-600 transition-colors hover:text-brand"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label="Producto">
						<h2 className="text-sm font-semibold text-ink">Producto</h2>
						<ul className="mt-4 space-y-3">
							{PRODUCT_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-slate-600 transition-colors hover:text-brand"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label="Empresa">
						<h2 className="text-sm font-semibold text-ink">Empresa</h2>
						<ul className="mt-4 space-y-3">
							{COMPANY_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-slate-600 transition-colors hover:text-brand"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label="Legal">
						<h2 className="text-sm font-semibold text-ink">Legal</h2>
						<ul className="mt-4 space-y-3">
							{LEGAL_LINKS.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-slate-600 transition-colors hover:text-brand"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>

				<div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
					<p>© {new Date().getFullYear()} Yupay. Todos los derechos reservados.</p>
					<p className="flex flex-wrap items-center gap-x-2 gap-y-1">
						<span>yupay.vesla.lat</span>
						<span aria-hidden="true" className="text-slate-300">
							·
						</span>
						<span>Hecho en Perú para negocios que facturan electrónicamente.</span>
					</p>
				</div>
			</div>
		</footer>
	);
}
