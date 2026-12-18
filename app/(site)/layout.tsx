import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
	robots: {
		index: true,
		follow: true,
	},
};

export default function SiteLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-screen flex-col">
			<a
				href="#contenido"
				className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand focus:shadow-panel"
			>
				Saltar al contenido
			</a>
			<SiteHeader />
			<main id="contenido" className="flex-1">
				{children}
			</main>
			<SiteFooter />
		</div>
	);
}
