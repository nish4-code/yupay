export interface SampleXmlFile {
	name: string;
	xml: string;
}

interface SampleSeed {
	name: string;
	typeCode: "01" | "03";
	serieNumero: string;
	fecha: string;
	moneda: "PEN" | "USD";
	supplierRuc: string;
	supplierName: string;
	customerDocType: "1" | "6";
	customerDocNumber: string;
	customerName: string;
	description: string;
	base: number;
	igv: number;
	total: number;
	exchangeRate?: number;
}

function money(value: number): string {
	return value.toFixed(2);
}

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

function buildInvoiceXml(seed: SampleSeed): string {
	const currency = seed.moneda;
	const exchangeRateBlock = seed.exchangeRate
		? `
  <cac:PaymentExchangeRate>
    <cbc:SourceCurrencyCode>${currency}</cbc:SourceCurrencyCode>
    <cbc:SourceCurrencyBaseRate>1.00</cbc:SourceCurrencyBaseRate>
    <cbc:TargetCurrencyCode>PEN</cbc:TargetCurrencyCode>
    <cbc:TargetCurrencyBaseRate>1.00</cbc:TargetCurrencyBaseRate>
    <cbc:CalculationRate>${seed.exchangeRate.toFixed(4)}</cbc:CalculationRate>
    <cbc:Date>${seed.fecha}</cbc:Date>
  </cac:PaymentExchangeRate>`
		: "";

	return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
  xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
  xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>2.0</cbc:CustomizationID>
  <cbc:ID>${seed.serieNumero}</cbc:ID>
  <cbc:IssueDate>${seed.fecha}</cbc:IssueDate>
  <cbc:InvoiceTypeCode listID="0101">${seed.typeCode}</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>${currency}</cbc:DocumentCurrencyCode>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6">${seed.supplierRuc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>${escapeXml(seed.supplierName)}</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="${seed.customerDocType}">${seed.customerDocNumber}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>${escapeXml(seed.customerName)}</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>${exchangeRateBlock}
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="${currency}">${money(seed.igv)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="${currency}">${money(seed.base)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="${currency}">${money(seed.igv)}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID schemeID="UN/ECE 5305" schemeName="Tax Category Identifier">S</cbc:ID>
        <cac:TaxScheme>
          <cbc:ID schemeID="UN/ECE 5153" schemeAgencyID="6">1000</cbc:ID>
          <cbc:Name>IGV</cbc:Name>
          <cbc:TaxTypeCode>VAT</cbc:TaxTypeCode>
        </cac:TaxScheme>
      </cac:TaxCategory>
      <cbc:Percent>18.00</cbc:Percent>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="${currency}">${money(seed.base)}</cbc:LineExtensionAmount>
    <cbc:TaxInclusiveAmount currencyID="${currency}">${money(seed.total)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="${currency}">${money(seed.total)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="NIU">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="${currency}">${money(seed.base)}</cbc:LineExtensionAmount>
    <cac:TaxTotal>
      <cbc:TaxAmount currencyID="${currency}">${money(seed.igv)}</cbc:TaxAmount>
      <cac:TaxSubtotal>
        <cbc:TaxableAmount currencyID="${currency}">${money(seed.base)}</cbc:TaxableAmount>
        <cbc:TaxAmount currencyID="${currency}">${money(seed.igv)}</cbc:TaxAmount>
        <cac:TaxCategory>
          <cbc:ID schemeID="UN/ECE 5305" schemeName="Tax Category Identifier">S</cbc:ID>
          <cac:TaxScheme>
            <cbc:ID schemeID="UN/ECE 5153" schemeAgencyID="6">1000</cbc:ID>
            <cbc:Name>IGV</cbc:Name>
          </cac:TaxScheme>
        </cac:TaxCategory>
        <cbc:Percent>18.00</cbc:Percent>
      </cac:TaxSubtotal>
    </cac:TaxTotal>
    <cac:Item>
      <cbc:Description>${escapeXml(seed.description)}</cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${currency}">${money(seed.base)}</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>
`;
}

const SAMPLE_SEEDS: SampleSeed[] = [
	{
		name: "F001-00001234-estudio-andino.xml",
		typeCode: "01",
		serieNumero: "F001-00001234",
		fecha: "2026-11-08",
		moneda: "PEN",
		supplierRuc: "20512345671",
		supplierName: "Estudio Andino Contadores S.A.C.",
		customerDocType: "6",
		customerDocNumber: "20480011229",
		customerName: "Minera Los Andes S.A.C.",
		description: "Asesoría contable mensual - noviembre",
		base: 4500,
		igv: 810,
		total: 5310,
	},
	{
		name: "B001-00000456-cafe-del-valle.xml",
		typeCode: "03",
		serieNumero: "B001-00000456",
		fecha: "2026-11-21",
		moneda: "PEN",
		supplierRuc: "10456789124",
		supplierName: "Café del Valle E.I.R.L.",
		customerDocType: "1",
		customerDocNumber: "44445556",
		customerName: "Lucía Quispe Rojas",
		description: "Café de especialidad por mayor (50 kg)",
		base: 620,
		igv: 111.6,
		total: 731.6,
	},
	{
		name: "F001-00001235-consultora-pacifico.xml",
		typeCode: "01",
		serieNumero: "F001-00001235",
		fecha: "2026-12-04",
		moneda: "USD",
		supplierRuc: "20601122333",
		supplierName: "Consultora Pacífico S.A.C.",
		customerDocType: "6",
		customerDocNumber: "20555123451",
		customerName: "Inversiones Alto Perú S.A.C.",
		description: "Consultoría en comercio exterior",
		base: 1000,
		igv: 180,
		total: 1180,
		exchangeRate: 3.75,
	},
	{
		name: "B001-00000457-ferreteria-san-martin.xml",
		typeCode: "03",
		serieNumero: "B001-00000457",
		fecha: "2026-12-15",
		moneda: "PEN",
		supplierRuc: "10432109874",
		supplierName: "Ferretería San Martín E.I.R.L.",
		customerDocType: "1",
		customerDocNumber: "45556677",
		customerName: "Carlos Mendoza Díaz",
		description: "Herramientas manuales para taller",
		base: 980,
		igv: 176.4,
		total: 1156.4,
	},
	{
		name: "F001-00001236-estudio-andino.xml",
		typeCode: "01",
		serieNumero: "F001-00001236",
		fecha: "2026-12-15",
		moneda: "PEN",
		supplierRuc: "20512345671",
		supplierName: "Estudio Andino Contadores S.A.C.",
		customerDocType: "6",
		customerDocNumber: "20601234565",
		customerName: "Textil Huancayo S.A.C.",
		description: "Declaración anual y revisión de libros",
		base: 2400,
		igv: 432,
		total: 2832,
	},
	{
		name: "B001-00000458-cafe-del-valle.xml",
		typeCode: "03",
		serieNumero: "B001-00000458",
		fecha: "2026-12-15",
		moneda: "PEN",
		supplierRuc: "10456789124",
		supplierName: "Café del Valle E.I.R.L.",
		customerDocType: "1",
		customerDocNumber: "46667788",
		customerName: "Rosa Paredes Campos",
		description: "Café molido y granos tostados",
		base: 380,
		igv: 68.4,
		total: 448.4,
	},
];

/** Lote de demostración: 6 comprobantes UBL 2.1 (3 facturas y 3 boletas, una en USD). */
export const SAMPLE_XML_FILES: SampleXmlFile[] = SAMPLE_SEEDS.map((seed) => ({
	name: seed.name,
	xml: buildInvoiceXml(seed),
}));

/** Datos del lote de ejemplo para vistas previas estáticas de la landing. */
export const SAMPLE_PREVIEW_ROWS = [
	{ fecha: "08 nov", documento: "F001-00001234", emisor: "Estudio Andino Contadores", total: "S/ 5,310.00" },
	{ fecha: "21 nov", documento: "B001-00000456", emisor: "Café del Valle", total: "S/ 731.60" },
	{ fecha: "04 dic", documento: "F001-00001235", emisor: "Consultora Pacífico", total: "US$ 1,180.00" },
	{ fecha: "15 dic", documento: "B001-00000457", emisor: "Ferretería San Martín", total: "S/ 1,156.40" },
	{ fecha: "15 dic", documento: "F001-00001236", emisor: "Estudio Andino Contadores", total: "S/ 2,832.00" },
	{ fecha: "15 dic", documento: "B001-00000458", emisor: "Café del Valle", total: "S/ 448.40" },
] as const;

export const SAMPLE_PREVIEW_TOTALS = {
	basePen: 12630,
	igvPen: 2273.4,
	totalPen: 14903.4,
	count: 6,
} as const;
