import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface LegalPageProps {
	breadcrumbLabel: string;
	icon: LucideIcon;
	title: string;
	description: string;
	updatedAt?: string;
	children: ReactNode;
}

/** Estructura compartida de las páginas legales y de confianza (hero + contenido de lectura). */
export default function LegalPage({
	breadcrumbLabel,
	icon: Icon,
	title,
	description,
	updatedAt,
	children,
}: LegalPageProps) {
	return (
		<>
			<section className="relative isolate overflow-hidden border-b border-slate-200/80 bg-white">
				<div
					className="ledger-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
					aria-hidden="true"
				/>
				<div className="mx-auto max-w-4xl px-4 pb-10 pt-7 sm:px-6 sm:pb-12 lg:px-8 lg:pt-9">
					<nav
						aria-label="Ruta de navegación"
						className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
					>
						<Link href="/" className="rounded transition-colors hover:text-brand">
							Inicio
						</Link>
						<ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
						<span className="text-slate-700" aria-current="page">
							{breadcrumbLabel}
						</span>
					</nav>
					<div className="mt-8 flex items-center gap-2.5">
						<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
							<Icon className="h-[18px] w-[18px]" aria-hidden="true" />
						</span>
						{updatedAt && (
							<span className="text-sm font-medium text-slate-500">
								Última actualización: {updatedAt}
							</span>
						)}
					</div>
					<h1 className="text-balance mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-[2.6rem]">
						{title}
					</h1>
					<p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
						{description}
					</p>
				</div>
			</section>

			<div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
				<article className="space-y-10">{children}</article>
			</div>
		</>
	);
}

export function LegalSection({
	id,
	title,
	children,
}: {
	id?: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-24">
			<h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
			<div className="mt-3 space-y-3 text-[15px] leading-7 text-slate-600 [&_a]:font-medium [&_a]:text-brand [&_a]:underline-offset-2 hover:[&_a]:underline [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
				{children}
			</div>
		</section>
	);
}
