import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site-config";

/**
 * Solo se listan las páginas públicas. El Dashboard y sus vistas quedan fuera
 * a propósito: son una herramienta local por usuario, no contenido indexable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	const guidePages: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
		url: `${SITE_URL}/guias/${guide.slug}`,
		lastModified: new Date(guide.dateModified),
		changeFrequency: "monthly",
		priority: 0.7,
	}));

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
		{
			url: `${SITE_URL}/guias`,
			lastModified,
			changeFrequency: "weekly",
			priority: 0.7,
		},
		...guidePages,
		{
			url: `${SITE_URL}/acerca`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.4,
		},
		{
			url: `${SITE_URL}/contacto`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.4,
		},
		{
			url: `${SITE_URL}/privacidad`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.4,
		},
		{
			url: `${SITE_URL}/terminos`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.4,
		},
	];
}
