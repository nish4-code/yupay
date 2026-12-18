import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import {
	SITE_DESCRIPTION,
	SITE_LOCALE,
	SITE_NAME,
	SITE_THEME_COLOR,
	SITE_URL,
} from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

const defaultTitle = "Yupay — XML de SUNAT a Excel, IGV y detracciones";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: defaultTitle,
		template: `%s | ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	applicationName: SITE_NAME,
	keywords: [
		"XML SUNAT a Excel",
		"convertir XML SUNAT",
		"facturas electrónicas Perú",
		"boletas electrónicas UBL 2.1",
		"calcular IGV",
		"calcular detracción",
		"detracciones SUNAT",
		"utilidades tributarias Perú",
		"Yupay",
	],
	authors: [{ name: "Yupay" }],
	creator: "Yupay",
	publisher: "Yupay",
	openGraph: {
		type: "website",
		locale: SITE_LOCALE,
		url: SITE_URL,
		siteName: SITE_NAME,
		title: defaultTitle,
		description: SITE_DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: defaultTitle,
		description: SITE_DESCRIPTION,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: SITE_THEME_COLOR,
	colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<html lang="es-PE" className={inter.variable}>
			<body className="min-h-screen bg-canvas font-sans text-ink antialiased">{children}</body>
		</html>
	);
}
