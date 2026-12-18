import type { Metadata } from "next";
import HistoryView from "@/components/dashboard/HistoryView";

export const metadata: Metadata = {
	title: "Historial",
};

export default function DashboardHistoryPage() {
	return <HistoryView />;
}
