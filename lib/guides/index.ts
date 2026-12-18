import { guide as xmlGuide } from "@/lib/guides/como-leer-xml-factura-electronica-sunat";
import { guide as igvGuide } from "@/lib/guides/diferencia-entre-igv-incluido-y-mas-igv";
import { guide as detraccionGuide } from "@/lib/guides/que-son-las-detracciones-sunat-guia-basica";
import type { Guide } from "@/lib/guides/types";

export const GUIDES: readonly Guide[] = [xmlGuide, igvGuide, detraccionGuide];

export function getGuide(slug: string): Guide | undefined {
	return GUIDES.find((guide) => guide.slug === slug);
}

export function getOtherGuides(slug: string): Guide[] {
	return GUIDES.filter((guide) => guide.slug !== slug);
}
