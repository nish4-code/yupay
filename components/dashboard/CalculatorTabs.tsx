"use client";

import { useState } from "react";
import { BadgePercent, Landmark } from "lucide-react";
import DetraccionCalculator from "@/components/tools/DetraccionCalculator";
import IgvCalculator from "@/components/tools/IgvCalculator";
import { cn } from "@/lib/utils";

type CalculatorTab = "igv" | "detraccion";

const TABS: { value: CalculatorTab; label: string; icon: typeof BadgePercent }[] = [
	{ value: "igv", label: "IGV", icon: BadgePercent },
	{ value: "detraccion", label: "Detracción", icon: Landmark },
];

export default function CalculatorTabs() {
	const [tab, setTab] = useState<CalculatorTab>("igv");

	return (
		<div>
			<div
				role="tablist"
				aria-label="Calculadoras disponibles"
				className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
			>
				{TABS.map((item) => {
					const Icon = item.icon;
					const selected = tab === item.value;
					return (
						<button
							key={item.value}
							id={`calc-tab-${item.value}`}
							type="button"
							role="tab"
							aria-selected={selected}
							aria-controls={`calc-panel-${item.value}`}
							tabIndex={selected ? 0 : -1}
							onClick={() => setTab(item.value)}
							className={cn(
								"inline-flex h-9 whitespace-nowrap items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors",
								selected
									? "bg-brand text-white shadow-sm"
									: "text-slate-600 hover:bg-slate-50 hover:text-ink",
							)}
						>
							<Icon className="h-4 w-4" aria-hidden="true" />
							{item.label}
						</button>
					);
				})}
			</div>

			<div
				id="calc-panel-igv"
				role="tabpanel"
				aria-labelledby="calc-tab-igv"
				hidden={tab !== "igv"}
				className="mt-4"
			>
				<IgvCalculator />
			</div>

			<div
				id="calc-panel-detraccion"
				role="tabpanel"
				aria-labelledby="calc-tab-detraccion"
				hidden={tab !== "detraccion"}
				className="mt-4"
			>
				<DetraccionCalculator />
			</div>
		</div>
	);
}
