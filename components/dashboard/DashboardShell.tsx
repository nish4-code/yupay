"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	ArrowLeft,
	Calculator,
	ChevronLeft,
	ChevronRight,
	FileSpreadsheet,
	History,
	LayoutDashboard,
	Menu,
	ShieldCheck,
	Sparkles,
	X,
} from "lucide-react";
import YupayLogo from "@/components/brand/YupayLogo";
import { cn } from "@/lib/utils";

interface NavItem {
	href: string;
	label: string;
	icon: typeof LayoutDashboard;
	exact?: boolean;
	badge?: string;
}

const NAV_ITEMS: NavItem[] = [
	{ href: "/dashboard", label: "Resumen", icon: LayoutDashboard, exact: true },
	{ href: "/dashboard/lote", label: "Lote de comprobantes", icon: FileSpreadsheet },
	{ href: "/dashboard/calculadoras", label: "Calculadoras", icon: Calculator },
	{ href: "/dashboard/historial", label: "Historial", icon: History },
	{ href: "/dashboard/plan-pro", label: "Plan Pro", icon: Sparkles, badge: "Pronto" },
];

const COLLAPSE_STORAGE_KEY = "yupay.sidebar.collapsed";

interface SidebarPanelProps {
	collapsed: boolean;
	mobile?: boolean;
	onToggleCollapse?: () => void;
	onNavigate?: () => void;
	onCloseMobile?: () => void;
}

function SidebarPanel({
	collapsed,
	mobile = false,
	onToggleCollapse,
	onNavigate,
	onCloseMobile,
}: SidebarPanelProps) {
	const pathname = usePathname();

	return (
		<div className="relative flex h-full min-h-0 flex-col">
			<div
				className={cn(
					"flex h-16 shrink-0 items-center border-b border-slate-100",
					collapsed ? "justify-center px-2" : "justify-between gap-2 px-5",
				)}
			>
				<Link
					href="/"
					className="rounded-lg"
					aria-label="Yupay, ir al inicio"
					title={collapsed ? "Yupay · ir al inicio" : undefined}
					onClick={onNavigate}
				>
					<YupayLogo variant={collapsed ? "icon-only" : "default"} />
				</Link>
				{mobile && onCloseMobile && (
					<button
						type="button"
						onClick={onCloseMobile}
						aria-label="Cerrar menú"
						className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-ink"
					>
						<X className="h-4 w-4" aria-hidden="true" />
					</button>
				)}
			</div>

			{!mobile && onToggleCollapse && (
				<button
					type="button"
					onClick={onToggleCollapse}
					aria-label={collapsed ? "Expandir barra lateral" : "Colapsar barra lateral"}
					title={collapsed ? "Expandir barra lateral" : "Colapsar barra lateral"}
					className="absolute -right-3 top-[22px] z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-slate-300 hover:text-ink lg:flex"
				>
					{collapsed ? (
						<ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
					) : (
						<ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
					)}
				</button>
			)}

			<nav aria-label="Navegación del dashboard" className="scrollbar-slim flex-1 overflow-y-auto px-3 py-4">
				{!collapsed && (
					<p className="mb-2 px-3 text-xs font-medium text-slate-400">Espacio de trabajo</p>
				)}
				<ul className="space-y-1">
					{NAV_ITEMS.map((item) => {
						const active = item.exact
							? pathname === item.href
							: pathname === item.href || pathname.startsWith(`${item.href}/`);
						const Icon = item.icon;

						return (
							<li key={item.href}>
								<Link
									href={item.href}
									onClick={onNavigate}
									aria-current={active ? "page" : undefined}
									title={collapsed ? item.label : undefined}
									className={cn(
										"group flex items-center rounded-xl text-sm font-medium transition-colors",
										collapsed ? "justify-center px-0 py-2.5" : "gap-3 px-3 py-2.5",
										active
											? "bg-brand-soft text-brand"
											: "text-slate-600 hover:bg-slate-50 hover:text-ink",
									)}
								>
									<Icon
										className={cn(
											"h-[18px] w-[18px] shrink-0",
											active ? "text-brand" : "text-slate-400 group-hover:text-slate-600",
										)}
										aria-hidden="true"
									/>
									{!collapsed && <span className="truncate">{item.label}</span>}
									{!collapsed && item.badge && (
										<span className="ml-auto shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 group-hover:bg-slate-200/70">
											{item.badge}
										</span>
									)}
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className={cn("shrink-0 border-t border-slate-100", collapsed ? "px-2 py-3" : "p-3")}>
				{collapsed ? (
					<div className="flex flex-col items-center gap-1.5">
						<span
							title="Tus datos se guardan solo en este navegador"
							className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-soft text-mint-dark"
						>
							<ShieldCheck className="h-4 w-4" aria-hidden="true" />
						</span>
						<Link
							href="/"
							title="Volver al sitio"
							aria-label="Volver al sitio"
							className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-50 hover:text-ink"
						>
							<ArrowLeft className="h-4 w-4" aria-hidden="true" />
						</Link>
					</div>
				) : (
					<>
						<div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
							<p className="flex items-center gap-2 text-xs font-semibold text-ink">
								<ShieldCheck className="h-4 w-4 text-mint-dark" aria-hidden="true" />
								Datos en tu navegador
							</p>
							<p className="mt-1.5 text-xs leading-5 text-slate-500">
								No guardamos tus datos en ningún servidor; el historial permanece solo en este
								navegador.
							</p>
						</div>
						<Link
							href="/"
							className="mt-1.5 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-ink"
						>
							<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
							Volver al sitio
						</Link>
					</>
				)}
			</div>
		</div>
	);
}

export default function DashboardShell({ children }: { children: ReactNode }) {
	const pathname = usePathname();
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		try {
			setCollapsed(window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === "1");
		} catch {
			// Si el almacenamiento no está disponible, la barra queda expandida.
		}
	}, []);

	useEffect(() => {
		setMobileOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (!mobileOpen) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMobileOpen(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [mobileOpen]);

	function toggleCollapsed() {
		setCollapsed((previous) => {
			const next = !previous;
			try {
				window.localStorage.setItem(COLLAPSE_STORAGE_KEY, next ? "1" : "0");
			} catch {
				// Preferencia no persistente; el estado de la sesión sigue funcionando.
			}
			return next;
		});
	}

	return (
		<div className="min-h-screen bg-canvas">
			<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md lg:hidden">
				<Link href="/" className="rounded-lg" aria-label="Yupay, ir al inicio">
					<YupayLogo />
				</Link>
				<button
					type="button"
					onClick={() => setMobileOpen(true)}
					aria-label="Abrir menú del dashboard"
					aria-expanded={mobileOpen}
					className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-ink"
				>
					<Menu className="h-5 w-5" aria-hidden="true" />
				</button>
			</header>

			<div className="flex items-center justify-center gap-1.5 border-b border-slate-200 bg-slate-50/90 px-4 py-2 text-center text-xs text-slate-600 lg:hidden">
				<ShieldCheck className="h-3.5 w-3.5 shrink-0 text-mint-dark" aria-hidden="true" />
				<span>No guardamos tus datos en ningún servidor; solo permanecen en este navegador.</span>
			</div>

			{mobileOpen && (
				<div
					className="fixed inset-0 z-50 lg:hidden"
					role="dialog"
					aria-modal="true"
					aria-label="Menú del dashboard"
				>
					<button
						type="button"
						aria-label="Cerrar menú"
						className="absolute inset-0 h-full w-full bg-slate-900/40 backdrop-blur-[2px]"
						onClick={() => setMobileOpen(false)}
					/>
					<aside className="animate-fade absolute inset-y-0 left-0 w-[18rem] max-w-[85vw] border-r border-slate-200 bg-white shadow-2xl">
						<SidebarPanel
							collapsed={false}
							mobile
							onNavigate={() => setMobileOpen(false)}
							onCloseMobile={() => setMobileOpen(false)}
						/>
					</aside>
				</div>
			)}

			<div className="lg:flex">
				<aside
					className={cn(
						"sticky top-0 hidden h-screen shrink-0 border-r border-slate-200 bg-white transition-[width] duration-200 ease-out lg:block",
						collapsed ? "w-[76px]" : "w-64",
					)}
				>
					<SidebarPanel collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
				</aside>

				<main
					id="contenido"
					className="mx-auto w-full min-w-0 max-w-[1440px] flex-1 px-4 py-6 sm:px-6 md:px-8 md:py-8"
				>
					{children}
				</main>
			</div>
		</div>
	);
}
