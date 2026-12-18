import type { Metadata } from "next";
import OverviewView from "@/components/dashboard/OverviewView";

export const metadata: Metadata = {
	title: "Resumen",
};

export default function DashboardPage() {
	return <OverviewView />;
}
