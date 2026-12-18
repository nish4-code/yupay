import type { FaqItem } from "@/components/SeoFaqSchema";

/**
 * Bloques de contenido de una guía. En `text`, `items` y celdas de tabla se admite
 * un marcado mínimo: **negrita**, `código` y enlaces [texto](/ruta-interna).
 */
export type GuideBlock =
	| { type: "p"; text: string }
	| { type: "h2"; text: string; id: string }
	| { type: "h3"; text: string }
	| { type: "ul"; items: string[] }
	| { type: "ol"; items: string[] }
	| { type: "table"; caption: string; headers: string[]; rows: string[][] }
	| { type: "code"; text: string; label?: string }
	| { type: "callout"; title: string; text: string };

export interface Guide {
	slug: string;
	/** Título H1 visible. */
	title: string;
	/** Título para <title> (sin el sufijo "| Yupay"). Máx. ~60 caracteres. */
	metaTitle: string;
	/** Meta description, 140–160 caracteres. */
	description: string;
	category: string;
	/** Fecha ISO yyyy-mm-dd. */
	datePublished: string;
	dateModified: string;
	readingMinutes: number;
	/** Párrafo de entrada que resume qué aprenderá el lector. */
	intro: string;
	blocks: GuideBlock[];
	/** Herramientas de Yupay relacionadas, mostradas al final. */
	relatedTools: { href: string; label: string; description: string }[];
	faqs?: FaqItem[];
}
