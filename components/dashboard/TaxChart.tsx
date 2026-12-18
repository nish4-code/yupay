"use client";

import {
	Bar,
	BarChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { formatCompactSoles, formatSoles } from "@/lib/format";
import type { ChartDatum } from "@/lib/invoice-utils";

interface TaxChartProps {
	data: ChartDatum[];
}

export default function TaxChart({ data }: TaxChartProps) {
	return (
		<div
			className="h-[300px] w-full sm:h-[320px]"
			role="img"
			aria-label="Gráfico de barras que compara la base imponible y el IGV de los comprobantes"
		>
			<ResponsiveContainer width="100%" height="100%">
				<BarChart
					data={data}
					margin={{ top: 8, right: 4, left: -8, bottom: 0 }}
					barGap={5}
					barCategoryGap="24%"
					accessibilityLayer
				>
					<CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
					<XAxis
						dataKey="label"
						tickLine={false}
						axisLine={{ stroke: "#CBD5E1" }}
						tick={{ fill: "#64748B", fontSize: 12 }}
						tickMargin={10}
						interval="preserveStartEnd"
						minTickGap={8}
					/>
					<YAxis
						tickLine={false}
						axisLine={false}
						tick={{ fill: "#64748B", fontSize: 12 }}
						tickFormatter={(value) => formatCompactSoles(Number(value))}
						width={70}
					/>
					<Tooltip
						cursor={{ fill: "rgba(30, 64, 175, 0.05)" }}
						contentStyle={{
							borderRadius: 12,
							border: "1px solid #E2E8F0",
							boxShadow: "0 12px 30px -18px rgba(15, 23, 42, 0.3)",
							fontFamily: "inherit",
							fontSize: 12,
							padding: "10px 12px",
							backgroundColor: "#FFFFFF",
						}}
						labelStyle={{ color: "#0F172A", fontWeight: 600, marginBottom: 4 }}
						formatter={(value, name) => {
							const label =
								typeof name === "string" && name.toLowerCase().includes("igv")
									? "IGV"
									: "Base imponible";
							return [formatSoles(Number(value)), label];
						}}
						labelFormatter={(_label, payload) => {
							const datum = payload?.[0]?.payload as ChartDatum | undefined;
							return datum?.fullLabel ?? "";
						}}
					/>
					<Bar dataKey="base" name="Base imponible" fill="#1E40AF" radius={[4, 4, 0, 0]} maxBarSize={34} />
					<Bar dataKey="igv" name="IGV" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={34} />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
}
