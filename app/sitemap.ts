import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

/**
 * Solo se listan las páginas públicas. El Dashboard y sus vistas quedan fuera
 * a propósito: son una herramienta local por usuario, no contenido indexable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	return [
		{
			url: `${SITE_URL}/`,
			lastModified,
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${SITE_URL}/herramientas/xml-a-excel`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/herramientas/calcular-igv`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${SITE_URL}/herramientas/calcular-detraccion`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.8,
		},
	];
}
