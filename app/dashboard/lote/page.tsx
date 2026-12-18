import type { Metadata } from "next";
import DashboardPageHeader from "@/components/dashboard/PageHeader";
import XmlToExcelTool from "@/components/tools/XmlToExcelTool";

export const metadata: Metadata = {
	title: "Lote de comprobantes",
};

export default function DashboardBatchPage() {
	return (
		<div>
			<DashboardPageHeader
				title="Lote de comprobantes"
				description="Sube tus facturas y boletas electrónicas UBL 2.1, revisa el resumen y descarga el Excel o guarda el lote para verlo en el Dashboard."
			/>
			<div className="mt-6">
				<XmlToExcelTool variant="dashboard" />
			</div>
			<p className="mt-4 text-xs leading-5 text-slate-500">
				Consejo: si vuelves a subir un archivo con el mismo nombre, Yupay reemplaza el anterior dentro
				del lote en lugar de duplicarlo.
			</p>
		</div>
	);
}
