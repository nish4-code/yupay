import type { Metadata } from "next";
import { SITE_LOCALE, SITE_NAME } from "@/lib/site-config";

interface PageMetadataInput {
	title: string;
	description: string;
	/** Ruta absoluta dentro del sitio, p. ej. "/privacidad". */
	path: string;
	type?: "website" | "article";
}

/** Metadata única por página: title, description, canonical y Open Graph/Twitter. */
export function pageMetadata({ title, description, path, type = "website" }: PageMetadataInput): Metadata {
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			type,
			locale: SITE_LOCALE,
			url: path,
			siteName: SITE_NAME,
			title: `${title} | ${SITE_NAME}`,
			description,
		},
		twitter: {
			card: "summary_large_image",
			title: `${title} | ${SITE_NAME}`,
			description,
		},
	};
}
