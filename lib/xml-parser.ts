import { XMLParser, XMLValidator } from "fast-xml-parser";
import { round2 } from "@/lib/tax-utils";

export type InvoiceKind =
	| "factura"
	| "boleta"
	| "nota-credito"
	| "nota-debito"
	| "gre-remitente"
	| "gre-transportista";

export interface InvoiceKindInfo {
	/** Código de tipo de documento SUNAT (catálogo 01). */
	code: string;
	label: string;
	/** Etiqueta corta para botones y filtros. */
	shortLabel: string;
	plural: string;
	singular: string;
}

export const INVOICE_KIND_INFO: Record<InvoiceKind, InvoiceKindInfo> = {
	factura: { code: "01", label: "Factura", shortLabel: "Factura", singular: "factura", plural: "facturas" },
	boleta: { code: "03", label: "Boleta", shortLabel: "Boleta", singular: "boleta", plural: "boletas" },
	"nota-credito": {
		code: "07",
		label: "Nota de crédito",
		shortLabel: "N. Crédito",
		singular: "nota de crédito",
		plural: "notas de crédito",
	},
	"nota-debito": {
		code: "08",
		label: "Nota de débito",
		shortLabel: "N. Débito",
		singular: "nota de débito",
		plural: "notas de débito",
	},
	"gre-remitente": {
		code: "09",
		label: "GRE Remitente",
		shortLabel: "GRE Remitente",
		singular: "GRE remitente",
		plural: "GRE remitente",
	},
	"gre-transportista": {
		code: "31",
		label: "GRE Transportista",
		shortLabel: "GRE Transportista",
		singular: "GRE transportista",
		plural: "GRE transportista",
	},
};

export const INVOICE_KINDS = Object.keys(INVOICE_KIND_INFO) as InvoiceKind[];

export function isInvoiceKind(value: unknown): value is InvoiceKind {
	return typeof value === "string" && value in INVOICE_KIND_INFO;
}

export interface ParsedInvoice {
	id: string;
	sourceFile?: string;
	tipo: InvoiceKind;
	tipoLabel: string;
	serie: string;
	numero: string;
	serieNumero: string;
	/** Fecha de emisión en formato YYYY-MM-DD. */
	fechaEmision: string;
	rucEmisor: string;
	razonSocial: string;
	rucAdquirente?: string;
	razonSocialAdquirente?: string;
	moneda: string;
	/** Soles por unidad de la moneda del comprobante. null si no vino tipo de cambio. */
	tipoCambio: number | null;
	/** Base imponible gravada, en la moneda del comprobante. */
	subtotal: number;
	/** IGV del comprobante, en su moneda original. */
	igv: number;
	/** Importe total a pagar, en la moneda del comprobante. */
	total: number;
	/** Importes equivalentes en soles para los KPI del Dashboard. */
	subtotalPen: number;
	igvPen: number;
	totalPen: number;
	/** Operaciones exoneradas del IGV (TaxScheme 9997), en la moneda del comprobante. */
	exonerado?: number;
	/** Operaciones inafectas (9998). */
	inafecto?: number;
	/** Operaciones de exportación (9995). */
	exportacion?: number;
	/** Transferencias gratuitas (9996). */
	gratuito?: number;
	/** Impuesto Selectivo al Consumo (2000). */
	isc?: number;
	/** Impuesto al consumo de bolsas de plástico (7152). */
	icbper?: number;
	/** Otros tributos y cargos (9999). */
	otrosTributos?: number;
	detraccion?: DetractionInfo;
	retencion?: RetentionInfo;
}

export interface DetractionInfo {
	/** Porcentaje de detracción (ej. 12). null si el XML no lo informa. */
	porcentaje: number | null;
	/** Monto a depositar en la cuenta de detracciones, en la moneda del comprobante. */
	monto: number;
	/** Código del bien o servicio sujeto a detracción (catálogo 54). */
	codigoBien?: string;
	/** Cuenta del Banco de la Nación donde se deposita. */
	cuenta?: string;
}

export interface RetentionInfo {
	porcentaje: number | null;
	monto: number;
}

export class XmlParseError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "XmlParseError";
	}
}

const parser = new XMLParser({
	ignoreAttributes: false,
	attributeNamePrefix: "@_",
	removeNSPrefix: true,
	parseTagValue: false,
	parseAttributeValue: false,
	trimValues: true,
	processEntities: true,
});

const INVOICE_TYPE_MAP: Record<string, InvoiceKind> = {
	"01": "factura",
	"03": "boleta",
};

const UNSUPPORTED_ROOTS: Record<string, string> = {
	SummaryDocuments: "resúmenes diarios",
	VoidedDocuments: "comunicaciones de baja",
	Retention: "comprobantes de retención",
	Perception: "comprobantes de percepción",
};

type XmlNode = unknown;

function isRecord(value: XmlNode): value is Record<string, XmlNode> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Convierte un nodo fila/objeto de fast-xml-parser en arreglo. */
function asArray<T>(value: T | T[] | undefined | null): T[] {
	if (value === undefined || value === null) return [];
	return Array.isArray(value) ? value : [value];
}

/** Obtiene el texto de un nodo, aunque tenga atributos (donde el texto vive en #text). */
function textOf(value: XmlNode): string {
	if (value === undefined || value === null) return "";
	if (typeof value === "string") return value.trim();
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	if (Array.isArray(value)) {
		for (const item of value) {
			const text = textOf(item);
			if (text) return text;
		}
		return "";
	}
	if (isRecord(value)) {
		if ("#text" in value) return textOf(value["#text"]);
	}
	return "";
}

/** Navega por una ruta de etiquetas sin preocuparse por si son objetos o arreglos. */
function pathOf(node: XmlNode, path: string[]): XmlNode {
	let current: XmlNode = node;
	for (const key of path) {
		if (Array.isArray(current)) {
			current = current[0];
		}
		if (!isRecord(current)) return undefined;
		current = current[key];
		if (current === undefined || current === null) return undefined;
	}
	return current;
}

function textAt(node: XmlNode, path: string[]): string {
	return textOf(pathOf(node, path));
}

/** Interpreta un importe UBL. Acepta punto decimal y rechaza valores no numéricos. */
function amountOf(value: XmlNode): number {
	const text = textOf(value).replace(/\s/g, "").replace(/,/g, "");
	if (!text) return 0;
	const parsed = Number(text);
	return Number.isFinite(parsed) ? parsed : 0;
}

function amountOrNull(value: XmlNode): number | null {
	const text = textOf(value).replace(/\s/g, "").replace(/,/g, "");
	if (!text) return null;
	const parsed = Number(text);
	return Number.isFinite(parsed) ? parsed : null;
}

function normalizeDate(raw: string): string {
	const text = raw.trim();
	if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text.slice(0, 10);

	const peruDate = /^(\d{2})[/-](\d{2})[/-](\d{4})$/.exec(text);
	if (peruDate) return `${peruDate[3]}-${peruDate[2]}-${peruDate[1]}`;

	return text.slice(0, 10);
}

function makeId(): string {
	if (typeof globalThis.crypto?.randomUUID === "function") {
		return globalThis.crypto.randomUUID();
	}
	return `inv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function cleanRuc(value: string): string {
	return value.replace(/[^\dA-Za-z-]/g, "").trim();
}

function findRuc(party: XmlNode): string {
	const identifications = asArray(pathOf(party, ["PartyIdentification"]));
	for (const identification of identifications) {
		const id = cleanRuc(textAt(identification, ["ID"]) || textOf(identification));
		if (id) return id;
	}
	return cleanRuc(textAt(party, ["PartyTaxScheme", "CompanyID"]));
}

function findPartyName(party: XmlNode): string {
	const legalName = textAt(party, ["PartyLegalEntity", "RegistrationName"]);
	if (legalName) return legalName;
	const tradeName = textAt(party, ["PartyName", "Name"]);
	if (tradeName) return tradeName;
	return "";
}

function detectInvoiceType(invoice: XmlNode, serieNumero: string): InvoiceKind {
	const code = textAt(invoice, ["InvoiceTypeCode"]).replace(/[^\d]/g, "").slice(0, 2);
	let tipo: InvoiceKind | undefined = INVOICE_TYPE_MAP[code];

	if (!tipo && !code) {
		const prefix = serieNumero.charAt(0).toUpperCase();
		if (prefix === "F") tipo = "factura";
		if (prefix === "B") tipo = "boleta";
	}

	if (!tipo) {
		throw new XmlParseError(
			code
				? `Tipo de comprobante no admitido (código ${code}). Se procesan facturas (01), boletas (03), notas de crédito (07), notas de débito (08) y guías de remisión (09 y 31).`
				: "No se pudo identificar el tipo de comprobante. Se esperaba una factura o boleta UBL 2.1.",
		);
	}

	return tipo;
}

function extractExchangeRate(invoice: XmlNode, moneda: string): number | null {
	if (moneda === "PEN") return 1;

	const candidates = [
		...asArray(pathOf(invoice, ["PaymentExchangeRate"])),
		...asArray(pathOf(invoice, ["PricingExchangeRate"])),
		...asArray(pathOf(invoice, ["TaxExchangeRate"])),
	];

	for (const rateNode of candidates) {
		const source = textAt(rateNode, ["SourceCurrencyCode"]).toUpperCase();
		const target = textAt(rateNode, ["TargetCurrencyCode"]).toUpperCase();
		const rate = amountOf(pathOf(rateNode, ["CalculationRate"]));
		if (!rate || rate <= 0) continue;

		if (source === moneda && target === "PEN") return rate;
		if (source === "PEN" && target === moneda) return 1 / rate;
	}

	return null;
}

interface TaxFigures {
	base: number;
	igv: number;
	foundTaxSubtotal: boolean;
}

interface OperationBreakdown {
	exonerado: number;
	inafecto: number;
	exportacion: number;
	gratuito: number;
	isc: number;
	icbper: number;
	otrosTributos: number;
}

/** Separa las operaciones no gravadas y otros tributos (catálogo 05 de SUNAT). */
function extractOperations(invoice: XmlNode): OperationBreakdown {
	const result: OperationBreakdown = {
		exonerado: 0,
		inafecto: 0,
		exportacion: 0,
		gratuito: 0,
		isc: 0,
		icbper: 0,
		otrosTributos: 0,
	};

	for (const taxTotal of asArray(pathOf(invoice, ["TaxTotal"]))) {
		for (const subtotal of asArray(pathOf(taxTotal, ["TaxSubtotal"]))) {
			const scheme = pathOf(subtotal, ["TaxCategory", "TaxScheme"]) ?? pathOf(subtotal, ["TaxScheme"]);
			const id = textAt(scheme, ["ID"]);
			const taxable = amountOf(pathOf(subtotal, ["TaxableAmount"]));
			const tax = amountOf(pathOf(subtotal, ["TaxAmount"]));
			if (id === "9997") result.exonerado += taxable;
			else if (id === "9998") result.inafecto += taxable;
			else if (id === "9995") result.exportacion += taxable;
			else if (id === "9996") result.gratuito += taxable;
			else if (id === "2000") result.isc += tax;
			else if (id === "7152") result.icbper += tax;
			else if (id === "9999") result.otrosTributos += tax;
		}
	}

	return result;
}

function normalizeText(value: string): string {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase();
}

/** Lee las condiciones de pago de detracción y retención (cac:PaymentTerms / cac:PaymentMeans). */
function extractWithholdings(invoice: XmlNode): { detraccion?: DetractionInfo; retencion?: RetentionInfo } {
	const out: { detraccion?: DetractionInfo; retencion?: RetentionInfo } = {};

	for (const terms of asArray(pathOf(invoice, ["PaymentTerms"]))) {
		const label = normalizeText(textAt(terms, ["ID"]));
		const porcentaje = amountOrNull(pathOf(terms, ["PaymentPercent"]));
		const monto = amountOrNull(pathOf(terms, ["Amount"]));

		if (label.startsWith("detraccion")) {
			out.detraccion = {
				porcentaje,
				monto: monto ?? 0,
				codigoBien: textAt(terms, ["PaymentMeansID"]) || undefined,
			};
		} else if (label.startsWith("retencion")) {
			out.retencion = { porcentaje, monto: monto ?? 0 };
		}
	}

	for (const means of asArray(pathOf(invoice, ["PaymentMeans"]))) {
		const label = normalizeText(textAt(means, ["ID"]));
		if (label.startsWith("detraccion")) {
			const cuenta = textAt(means, ["PayeeFinancialAccount", "ID"]);
			out.detraccion = {
				porcentaje: out.detraccion?.porcentaje ?? null,
				monto: out.detraccion?.monto ?? 0,
				codigoBien: out.detraccion?.codigoBien,
				cuenta: cuenta || undefined,
			};
		}
	}

	return out;
}

function monetaryTotalOf(invoice: XmlNode): XmlNode {
	return pathOf(invoice, ["LegalMonetaryTotal"]) ?? pathOf(invoice, ["RequestedMonetaryTotal"]);
}

function extractTaxFigures(invoice: XmlNode, total: number): TaxFigures {
	const taxTotals = asArray(pathOf(invoice, ["TaxTotal"]));
	let base = 0;
	let igv = 0;
	let foundTaxSubtotal = false;

	for (const taxTotal of taxTotals) {
		const subtotals = asArray(pathOf(taxTotal, ["TaxSubtotal"]));
		for (const subtotal of subtotals) {
			const taxScheme = pathOf(subtotal, ["TaxCategory", "TaxScheme"]) ?? pathOf(subtotal, ["TaxScheme"]);
			const schemeId = textAt(taxScheme, ["ID"]).toUpperCase();
			const schemeName = textAt(taxScheme, ["Name"]).toUpperCase();
			// En SUNAT el IGV suele viajar como TaxScheme ID "1000" / Name "IGV";
			// algunos emisores usan directamente "IGV" como ID.
			const isIgv = schemeId === "1000" || schemeId === "IGV" || schemeName === "IGV";
			if (!isIgv) continue;

			foundTaxSubtotal = true;
			base += amountOf(pathOf(subtotal, ["TaxableAmount"]));
			igv += amountOf(pathOf(subtotal, ["TaxAmount"]));
		}
	}

	if (foundTaxSubtotal) {
		return { base: round2(base), igv: round2(igv), foundTaxSubtotal: true };
	}

	// Algunos XML simplificados solo traen cac:TaxTotal/cbc:TaxAmount, sin subtotales.
	let topLevelIgv = 0;
	let hasTopLevelIgv = false;
	for (const taxTotal of taxTotals) {
		const taxAmount = amountOrNull(pathOf(taxTotal, ["TaxAmount"]));
		if (taxAmount !== null) {
			topLevelIgv += taxAmount;
			hasTopLevelIgv = true;
		}
	}

	if (hasTopLevelIgv) {
		igv = round2(topLevelIgv);
		const lineExtension = amountOrNull(
			pathOf(monetaryTotalOf(invoice), ["LineExtensionAmount"]),
		);
		const allowances =
			amountOrNull(pathOf(monetaryTotalOf(invoice), ["AllowanceTotalAmount"])) ?? 0;
		base = round2(Math.max(0, (lineExtension ?? Math.max(0, total - igv)) - allowances));
		return { base, igv, foundTaxSubtotal: false };
	}

	return { base: 0, igv: 0, foundTaxSubtotal: false };
}

/**
 * Valida y parsea una factura o boleta electrónica UBL 2.1 de SUNAT.
 * Lanza XmlParseError con un mensaje legible si el archivo no es válido.
 */
export function parseUblInvoice(xml: string, sourceFile?: string): ParsedInvoice {
	if (typeof xml !== "string" || !xml.trim()) {
		throw new XmlParseError("El archivo está vacío.");
	}

	if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {
		throw new XmlParseError("El XML contiene declaraciones DOCTYPE o ENTITY no permitidas.");
	}

	const validation = XMLValidator.validate(xml);
	if (validation !== true) {
		const { msg, line, col } = validation.err;
		throw new XmlParseError(`El archivo no es un XML válido (${msg}, línea ${line}, columna ${col}).`);
	}

	let document: unknown;
	try {
		document = parser.parse(xml);
	} catch {
		throw new XmlParseError("No se pudo leer el XML. Revisa que el archivo no esté dañado.");
	}

	if (!isRecord(document)) {
		throw new XmlParseError("El archivo no contiene un documento XML reconocible.");
	}

	const rootName = ["Invoice", "CreditNote", "DebitNote", "DespatchAdvice"].find(
		(key) => document[key] !== undefined,
	);

	if (!rootName) {
		const otherRoot = Object.keys(document).find((key) => key in UNSUPPORTED_ROOTS);
		if (otherRoot) {
			throw new XmlParseError(
				`El archivo es un comprobante de ${UNSUPPORTED_ROOTS[otherRoot]}. Por ahora no se procesa este tipo de documento.`,
			);
		}
		throw new XmlParseError(
			"El XML no corresponde a un comprobante UBL 2.1 admitido (Invoice, CreditNote, DebitNote o DespatchAdvice).",
		);
	}

	const rootNode = document[rootName];
	const invoice = Array.isArray(rootNode) ? rootNode[0] : rootNode;
	if (!isRecord(invoice)) {
		throw new XmlParseError("La estructura del comprobante no es válida.");
	}

	const serieNumero = textAt(invoice, ["ID"]);
	if (!serieNumero) {
		throw new XmlParseError("El comprobante no tiene serie ni número (cbc:ID).");
	}

	let tipo: InvoiceKind;
	if (rootName === "CreditNote") tipo = "nota-credito";
	else if (rootName === "DebitNote") tipo = "nota-debito";
	else if (rootName === "DespatchAdvice") {
		const guideCode = textAt(invoice, ["DespatchAdviceTypeCode"]).replace(/[^\d]/g, "").slice(0, 2);
		tipo = guideCode === "31" ? "gre-transportista" : "gre-remitente";
	} else tipo = detectInvoiceType(invoice, serieNumero);
	const tipoLabel = INVOICE_KIND_INFO[tipo].label;
	const isGuide = rootName === "DespatchAdvice";
	// Las notas de crédito restan: se guardan con signo negativo para que los totales cuadren.
	const sign = tipo === "nota-credito" ? -1 : 1;
	const lastDash = serieNumero.lastIndexOf("-");
	const serie = lastDash > 0 ? serieNumero.slice(0, lastDash) : serieNumero;
	const numero = lastDash > 0 ? serieNumero.slice(lastDash + 1) : "";

	const fechaRaw = textAt(invoice, ["IssueDate"]);
	const fechaEmision = normalizeDate(fechaRaw);
	if (!fechaEmision) {
		throw new XmlParseError("El comprobante no tiene fecha de emisión (cbc:IssueDate).");
	}

	const monedaRaw = textAt(invoice, ["DocumentCurrencyCode"]).toUpperCase();
	const moneda = /^[A-Z]{3}$/.test(monedaRaw) ? monedaRaw : "PEN";

	const supplierParty = pathOf(invoice, [isGuide ? "DespatchSupplierParty" : "AccountingSupplierParty", "Party"]);
	const rucEmisor = findRuc(supplierParty);
	const razonSocial = findPartyName(supplierParty) || "Sin razón social";

	const customerParty = pathOf(invoice, [isGuide ? "DeliveryCustomerParty" : "AccountingCustomerParty", "Party"]);
	const rucAdquirente = findRuc(customerParty) || undefined;
	const razonSocialAdquirente = findPartyName(customerParty) || undefined;

	if (isGuide) {
		// Las guías de remisión no llevan importes: solo se registran como documento.
		return {
			id: makeId(),
			sourceFile: sourceFile?.trim() || undefined,
			tipo,
			tipoLabel,
			serie,
			numero,
			serieNumero,
			fechaEmision,
			rucEmisor,
			razonSocial,
			rucAdquirente,
			razonSocialAdquirente,
			moneda: "PEN",
			tipoCambio: 1,
			subtotal: 0,
			igv: 0,
			total: 0,
			subtotalPen: 0,
			igvPen: 0,
			totalPen: 0,
		};
	}

	const legalTotal = monetaryTotalOf(invoice);
	const payable = amountOrNull(pathOf(legalTotal, ["PayableAmount"]));
	const taxInclusive = amountOrNull(pathOf(legalTotal, ["TaxInclusiveAmount"])) ?? 0;

	if (payable === null && taxInclusive === 0) {
		throw new XmlParseError("El comprobante no tiene importe total (cac:LegalMonetaryTotal).");
	}

	const taxFigures = extractTaxFigures(invoice, payable ?? taxInclusive);
	let subtotal = taxFigures.base;
	let igv = taxFigures.igv;
	let total = round2(payable ?? taxInclusive);

	if (total === 0 && (subtotal > 0 || igv > 0)) {
		total = round2(subtotal + igv);
	}

	// Si no hay IGV en los totales de impuesto, el total es la única referencia.
	if (!taxFigures.foundTaxSubtotal && igv === 0) {
		subtotal = round2(total - igv);
	}

	const tipoCambio = extractExchangeRate(invoice, moneda);
	const conversion = tipoCambio ?? 1;
	subtotal *= sign;
	igv *= sign;
	total *= sign;

	const operations = extractOperations(invoice);
	const withholdings = extractWithholdings(invoice);
	const signed = (value: number): number | undefined => (value ? round2(value * sign) : undefined);

	return {
		id: makeId(),
		sourceFile: sourceFile?.trim() || undefined,
		tipo,
		tipoLabel,
		serie,
		numero,
		serieNumero,
		fechaEmision,
		rucEmisor,
		razonSocial,
		rucAdquirente,
		razonSocialAdquirente,
		moneda,
		tipoCambio,
		subtotal: round2(subtotal) || 0,
		igv: round2(igv) || 0,
		total: total || 0,
		subtotalPen: round2(subtotal * conversion) || 0,
		igvPen: round2(igv * conversion) || 0,
		totalPen: round2(total * conversion) || 0,
		exonerado: signed(operations.exonerado),
		inafecto: signed(operations.inafecto),
		exportacion: signed(operations.exportacion),
		gratuito: signed(operations.gratuito),
		isc: signed(operations.isc),
		icbper: signed(operations.icbper),
		otrosTributos: signed(operations.otrosTributos),
		detraccion: withholdings.detraccion
			? { ...withholdings.detraccion, monto: round2(withholdings.detraccion.monto * sign) || 0 }
			: undefined,
		retencion: withholdings.retencion
			? { ...withholdings.retencion, monto: round2(withholdings.retencion.monto * sign) || 0 }
			: undefined,
	};
}

export type ParseInvoiceResult =
	| { ok: true; invoice: ParsedInvoice }
	| { ok: false; error: string };

/** Variante segura de parseUblInvoice que no lanza excepciones. */
export function tryParseUblInvoice(xml: string, sourceFile?: string): ParseInvoiceResult {
	try {
		return { ok: true, invoice: parseUblInvoice(xml, sourceFile) };
	} catch (error) {
		if (error instanceof XmlParseError) return { ok: false, error: error.message };
		return { ok: false, error: "No se pudo procesar el archivo XML." };
	}
}
