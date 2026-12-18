"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { cn } from "@/lib/utils";

const CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
const DEFAULT_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_DEFAULT;

declare global {
	interface Window {
		adsbygoogle?: unknown[];
	}
}

interface AdBannerProps {
	/** ID del bloque de anuncios (data-ad-slot). Usa NEXT_PUBLIC_ADSENSE_SLOT_DEFAULT si se omite. */
	slot?: string;
	/** Altura mínima reservada en px para evitar saltos de layout (CLS). */
	minHeight?: number;
	className?: string;
}

/**
 * Contenedor de anuncio de Google AdSense con altura reservada.
 * - Sin NEXT_PUBLIC_ADSENSE_CLIENT_ID: en desarrollo muestra un placeholder y en producción no renderiza nada.
 * - Usar solo en páginas públicas (herramientas y guías), nunca en el Dashboard.
 */
export default function AdBanner({ slot, minHeight = 280, className }: AdBannerProps) {
	const adSlot = slot ?? DEFAULT_SLOT;
	const pushed = useRef(false);

	useEffect(() => {
		if (!CLIENT_ID || !adSlot || pushed.current) return;
		pushed.current = true;
		try {
			(window.adsbygoogle = window.adsbygoogle || []).push({});
		} catch {
			// AdSense puede rechazar el push si el bloque ya fue inicializado; es seguro ignorarlo.
		}
	}, [adSlot]);

	if (!CLIENT_ID) {
		if (process.env.NODE_ENV === "production") return null;
		return (
			<aside
				aria-label="Espacio reservado para publicidad"
				style={{ minHeight }}
				className={cn(
					"flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-xs font-medium text-slate-400",
					className,
				)}
			>
				Espacio de anuncio (se activa con NEXT_PUBLIC_ADSENSE_CLIENT_ID)
			</aside>
		);
	}

	return (
		<aside aria-label="Publicidad" className={cn("w-full", className)}>
			<p className="mb-1 text-center text-[10px] font-medium uppercase tracking-wider text-slate-400">
				Publicidad
			</p>
			<div style={{ minHeight }} className="w-full overflow-hidden">
				<Script
					id="adsense-loader"
					async
					strategy="afterInteractive"
					src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT_ID}`}
					crossOrigin="anonymous"
				/>
				{adSlot && (
					<ins
						className="adsbygoogle"
						style={{ display: "block", minHeight }}
						data-ad-client={CLIENT_ID}
						data-ad-slot={adSlot}
						data-ad-format="auto"
						data-full-width-responsive="true"
					/>
				)}
			</div>
		</aside>
	);
}
