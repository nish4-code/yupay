export interface FaqItem {
	question: string;
	answer: string;
}

export interface WebApplicationSchemaInput {
	name: string;
	description: string;
	url: string;
	featureList?: string[];
}

export interface BreadcrumbSchemaItem {
	name: string;
	url: string;
}

interface SeoFaqSchemaProps {
	faqs: readonly FaqItem[];
	application?: WebApplicationSchemaInput;
	breadcrumbs?: readonly BreadcrumbSchemaItem[];
}

/**
 * Inyecta datos estructurados JSON-LD (FAQPage, WebApplication y, opcionalmente,
 * BreadcrumbList) para que Google entienda cada herramienta de Yupay.
 * Es un componente de servidor: no añade JavaScript al cliente.
 */
export default function SeoFaqSchema({ faqs, application, breadcrumbs }: SeoFaqSchemaProps) {
	const graph: Record<string, unknown>[] = [];

	if (application) {
		graph.push({
			"@type": "WebApplication",
			"@id": `${application.url}#app`,
			name: application.name,
			description: application.description,
			url: application.url,
			applicationCategory: "BusinessApplication",
			operatingSystem: "Web",
			browserRequirements: "Requiere JavaScript habilitado",
			inLanguage: "es-PE",
			isAccessibleForFree: true,
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "PEN",
			},
			...(application.featureList && application.featureList.length > 0
				? { featureList: application.featureList }
				: {}),
			publisher: {
				"@type": "Organization",
				name: "Yupay",
				url: "https://yupay.vesla.lat",
			},
		});
	}

	if (faqs.length > 0) {
		graph.push({
			"@type": "FAQPage",
			"@id": `${application?.url ?? breadcrumbs?.[breadcrumbs.length - 1]?.url ?? "https://yupay.vesla.lat"}#faq`,
			mainEntity: faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.answer,
				},
			})),
		});
	}

	if (breadcrumbs && breadcrumbs.length > 0) {
		graph.push({
			"@type": "BreadcrumbList",
			itemListElement: breadcrumbs.map((crumb, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: crumb.name,
				item: crumb.url,
			})),
		});
	}

	if (graph.length === 0) return null;

	const jsonLd = JSON.stringify({
		"@context": "https://schema.org",
		"@graph": graph,
	}).replace(/</g, "\\u003c");

	return (
		<script
			type="application/ld+json"
			// El contenido se serializa desde datos controlados y se escapa "<" para evitar cierres prematuros.
			dangerouslySetInnerHTML={{ __html: jsonLd }}
		/>
	);
}
