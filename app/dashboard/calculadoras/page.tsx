import type { Metadata } from "next";
import CalculatorTabs from "@/components/dashboard/CalculatorTabs";
import DashboardPageHeader from "@/components/dashboard/PageHeader";

export const metadata: Metadata = {
	title: "Calculadoras",
};

export default function DashboardCalculatorsPage() {
	return (
		<div>
			<DashboardPageHeader
				title="Calculadoras"
				description="Calcula el IGV de una operación o la detracción que corresponde depositar en el Banco de la Nación, sin salir del panel."
			/>
			<div className="mt-6">
				<CalculatorTabs />
			</div>
			<p className="mt-4 text-xs leading-5 text-slate-500">
				Los cálculos son referenciales y se realizan en tu navegador. No se guarda nada de lo que
				escribas aquí.
			</p>
		</div>
	);
}
