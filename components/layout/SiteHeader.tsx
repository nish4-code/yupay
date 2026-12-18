"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Menu, X } from "lucide-react";
import YupayLogo from "@/components/brand/YupayLogo";

const NAV_LINKS = [
	{ href: "/#herramientas", label: "Herramientas" },
	{ href: "/#como-funciona", label: "Cómo funciona" },
	{ href: "/guias", label: "Guías" },
	{ href: "/privacidad", label: "Privacidad" },
];

export default function SiteHeader() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open]);

	return (
		<header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
			<div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
				<Link
					href="/"
					className="rounded-lg"
					aria-label="Yupay, ir al inicio"
					onClick={() => setOpen(false)}
				>
					<YupayLogo />
				</Link>

				<nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
					{NAV_LINKS.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-slate-600 transition-colors hover:text-ink"
						>
							{link.label}
						</Link>
					))}
				</nav>

				<div className="hidden items-center gap-3 md:flex">
					<Link
						href="/dashboard"
						className="inline-flex h-10 whitespace-nowrap items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.12)] transition-colors hover:bg-blue-900"
					>
						<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
						Ir al Dashboard
					</Link>
				</div>

				<button
					type="button"
					className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-ink md:hidden"
					aria-expanded={open}
					aria-controls="site-mobile-nav"
					aria-label={open ? "Cerrar menú" : "Abrir menú"}
					onClick={() => setOpen((current) => !current)}
				>
					{open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
				</button>

				{open && (
					<div
						id="site-mobile-nav"
						className="animate-fade absolute inset-x-0 top-full border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-panel md:hidden"
					>
						<nav aria-label="Navegación móvil" className="flex flex-col">
							{NAV_LINKS.map((link) => (
								<Link
									key={link.href}
									href={link.href}
									className="border-b border-slate-100 py-3 text-sm font-medium text-slate-700 transition-colors hover:text-brand"
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							))}
							<Link
								href="/dashboard"
								className="mt-4 inline-flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-blue-900"
								onClick={() => setOpen(false)}
							>
								<LayoutDashboard className="h-4 w-4" aria-hidden="true" />
								Ir al Dashboard
							</Link>
						</nav>
					</div>
				)}
			</div>
		</header>
	);
}
