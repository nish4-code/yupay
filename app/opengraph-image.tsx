import { ImageResponse } from "next/og";

export const alt = "Yupay — Tus XML de SUNAT en Excel, en segundos";
export const size = {
	width: 1200,
	height: 630,
};
export const contentType = "image/png";

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" fill="none"><rect x="2" y="2" width="36" height="36" rx="10" fill="#1E40AF"/><rect x="2.5" y="2.5" width="35" height="35" rx="9.5" stroke="rgba(255,255,255,0.16)" stroke-width="0.75"/><path d="M12 10.5L20 19.5L28 10.5" stroke="#FFFFFF" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 19.5V30" stroke="#FFFFFF" stroke-width="3.1" stroke-linecap="round"/><circle cx="12" cy="10.5" r="2.35" fill="#FFFFFF"/><circle cx="28" cy="10.5" r="2.35" fill="#FFFFFF"/><circle cx="20" cy="30" r="2.35" fill="#FFFFFF"/><circle cx="20" cy="19.5" r="3.45" fill="#10B981" stroke="#FFFFFF" stroke-width="1.7"/></svg>`;

function markDataUri(svg: string): string {
	const base64 =
		typeof Buffer !== "undefined"
			? Buffer.from(svg).toString("base64")
			: btoa(unescape(encodeURIComponent(svg)));
	return `data:image/svg+xml;base64,${base64}`;
}

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "72px 80px",
					background:
						"radial-gradient(circle at 82% 12%, rgba(59,130,246,0.45), transparent 42%), linear-gradient(135deg, #0F172A 0%, #1E3A8A 58%, #1E40AF 100%)",
					color: "#FFFFFF",
					fontFamily: "sans-serif",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: 20 }}>
					<div
						style={{
							width: 76,
							height: 76,
							borderRadius: 20,
							background: "#FFFFFF",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							boxShadow: "0 18px 40px -18px rgba(2, 6, 23, 0.65)",
						}}
					>
						<img src={markDataUri(MARK_SVG)} width={60} height={60} alt="" />
					</div>
					<div
						style={{
							fontSize: 46,
							fontWeight: 600,
							letterSpacing: -1.8,
						}}
					>
						Yupay
					</div>
					<div
						style={{
							marginLeft: 10,
							padding: "8px 14px",
							borderRadius: 999,
							border: "1px solid rgba(255,255,255,0.24)",
							background: "rgba(255,255,255,0.08)",
							fontSize: 20,
							color: "rgba(255,255,255,0.82)",
						}}
					>
						yupay.vesla.lat
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
					<div
						style={{
							fontSize: 72,
							fontWeight: 600,
							lineHeight: 1.04,
							letterSpacing: -3,
							maxWidth: 930,
						}}
					>
						Tus XML de SUNAT en Excel, en segundos.
					</div>
					<div
						style={{
							fontSize: 30,
							lineHeight: 1.35,
							color: "rgba(255,255,255,0.72)",
							maxWidth: 840,
						}}
					>
						XML a Excel, calculadora de IGV y detracciones. 100% en tu navegador,
						sin subir archivos a ningún servidor.
					</div>
				</div>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						fontSize: 22,
						color: "rgba(255,255,255,0.64)",
					}}
				>
					<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
						<div
							style={{
								width: 10,
								height: 10,
								borderRadius: 999,
								background: "#10B981",
							}}
						/>
						<span>Privacidad local · Hecho en Perú</span>
					</div>
					<span>Utilidades tributarias para negocios</span>
				</div>
			</div>
		),
		size,
	);
}
