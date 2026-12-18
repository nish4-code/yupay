import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ToolHeroProps {
	breadcrumbLabel: string;
	icon: LucideIcon;
	title: string;
	description: string;
}

/** Cabecera compartida de las páginas públicas de herramientas. */
export default function ToolHero({ breadcrumbLabel, icon: Icon, title, description }: ToolHeroProps) {
	return (
		<section className="relative isolate overflow-hidden border-b border-slate-200/80 bg-white">
			<div
				className="ledger-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
				aria-hidden="true"
			/>
			<div
				className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl"
				aria-hidden="true"
			/>
			<div className="mx-auto max-w-6xl px-4 pb-12 pt-7 sm:px-6 sm:pb-14 lg:px-8 lg:pt-9">
				<nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
					<Link href="/" className="rounded transition-colors hover:text-brand">
						Inicio
					</Link>
					<ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
					<Link href="/#herramientas" className="rounded transition-colors hover:text-brand">
						Herramientas
					</Link>
					<ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
					<span className="text-slate-700" aria-current="page">
						{breadcrumbLabel}
					</span>
				</nav>

				<div className="mt-8 max-w-3xl">
					<div className="flex items-center gap-2.5">
						<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
							<Icon className="h-[18px] w-[18px]" aria-hidden="true" />
						</span>
						<span className="text-sm font-medium text-slate-600">Herramienta gratuita</span>
					</div>
					<h1 className="text-balance mt-5 text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.04em] text-ink sm:text-[2.85rem]">
						{title}
					</h1>
					<p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
						{description}
					</p>
				</div>
			</div>
		</section>
	);
}
