import type { Metadata } from "next";
import type { ReactNode } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
	title: {
		default: "Dashboard",
		template: "%s | Yupay",
	},
	description:
		"Panel de Yupay para revisar el total facturado, el IGV, la base imponible y los comprobantes procesados desde tus XML.",
	robots: {
		index: false,
		follow: false,
	},
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
	return <DashboardShell>{children}</DashboardShell>;
}
