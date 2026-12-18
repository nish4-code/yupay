import type { Guide } from "./types";

export const guide: Guide = {
	slug: "como-leer-xml-factura-electronica-sunat",
	title: "Cómo leer un XML de factura electrónica SUNAT sin ser programador",
	metaTitle: "Cómo leer el XML UBL 2.1 de una factura SUNAT",
	description:
		"Aprende a interpretar el XML UBL 2.1 de una factura electrónica peruana: etiquetas clave, códigos de documento, impuestos, detracción, notas de crédito y errores comunes.",
	category: "Facturación electrónica",
	datePublished: "2026-12-18",
	dateModified: "2026-12-18",
	readingMinutes: 6,
	intro:
		"Cada factura electrónica en Perú viaja como un archivo XML con formato UBL 2.1. A simple vista parece un montón de etiquetas, pero es un documento ordenado y legible si sabes dónde mirar. En esta guía aprenderás a ubicar el emisor, el cliente, los montos, los impuestos y las líneas de detalle, a reconocer los códigos más usados y a evitar los errores típicos al abrir el archivo. No necesitas programar: basta un editor de texto o el navegador.",
	blocks: [
		{ type: "h2", id: "que-es-el-xml-ubl", text: "Qué es el XML UBL 2.1 de una factura" },
		{
			type: "p",
			text: "UBL (Universal Business Language) es un estándar que define cómo se estructura un comprobante en formato XML. En el Perú, los comprobantes electrónicos se emiten con la versión 2.1 y se envían a SUNAT, directamente o a través de un proveedor de servicios electrónicos (PSE) o un operador de servicios electrónicos (OSE). El XML es el comprobante con validez; el PDF es solo una representación impresa.",
		},
		{
			type: "p",
			text: "Un XML se lee como un árbol: cada dato va entre una etiqueta de apertura y una de cierre, por ejemplo `<cbc:ID>F001-00000123</cbc:ID>`. El prefijo `cbc` indica datos básicos (valores simples) y `cac` indica agrupadores que contienen otras etiquetas, como el emisor o los totales.",
		},
		{ type: "h2", id: "como-abrirlo", text: "Cómo abrir el archivo" },
		{
			type: "ul",
			items: [
				"**Navegador:** arrastra el .xml a Chrome o Firefox; mostrará el árbol con sangrías.",
				"**Editor de texto:** el Bloc de notas sirve, pero VS Code o Notepad++ colorean las etiquetas y facilitan la lectura.",
				"**Excel:** si necesitas tabular muchos comprobantes, usa [convertir XML de SUNAT a Excel](/herramientas/xml-a-excel).",
			],
		},
		{ type: "h2", id: "etiquetas-clave", text: "Las etiquetas clave que debes ubicar" },
		{
			type: "p",
			text: "No hace falta entender todo el archivo. Con estas etiquetas ya puedes validar lo esencial de una factura.",
		},
		{
			type: "table",
			caption: "Etiquetas principales de una factura UBL 2.1",
			headers: ["Etiqueta", "Qué significa", "Ejemplo"],
			rows: [
				["`cbc:ID`", "Serie y correlativo del comprobante", "F001-00000123"],
				["`cbc:IssueDate`", "Fecha de emisión (AAAA-MM-DD)", "2026-12-18"],
				["`cbc:InvoiceTypeCode`", "Tipo de documento (catálogo SUNAT)", "01"],
				["`cbc:DocumentCurrencyCode`", "Moneda del comprobante", "PEN"],
				["`cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID`", "RUC del emisor", "20123456789"],
				["`cac:PartyLegalEntity/cbc:RegistrationName`", "Razón social", "EMPRESA DEMO S.A.C."],
				["`cac:TaxTotal/cac:TaxSubtotal`", "Detalle de cada impuesto", "IGV 180.00"],
				["`cac:LegalMonetaryTotal/cbc:PayableAmount`", "Importe total a pagar", "1180.00"],
				["`cac:InvoiceLine`", "Cada ítem facturado", "Cantidad, precio, impuesto"],
			],
		},
		{
			type: "p",
			text: "El cliente aparece en `cac:AccountingCustomerParty`, con la misma estructura que el emisor. Su documento de identidad se indica con un `schemeID` (6 para RUC, 1 para DNI).",
		},
		{ type: "h2", id: "ejemplo-xml", text: "Un fragmento real, paso a paso" },
		{
			type: "p",
			text: "Este fragmento simplificado (con datos ficticios) muestra una factura de base 1,000.00, IGV 180.00 y total 1,180.00. Un XML real incluye además firma digital y más campos.",
		},
		{
			type: "code",
			label: "XML de ejemplo (simplificado)",
			text: `<Invoice>
  <cbc:ID>F001-00000123</cbc:ID>
  <cbc:IssueDate>2026-12-18</cbc:IssueDate>
  <cbc:InvoiceTypeCode listID="0101">01</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>PEN</cbc:DocumentCurrencyCode>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6">20123456789</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>EMPRESA DEMO S.A.C.</cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="PEN">180.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="PEN">1000.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="PEN">180.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cac:TaxScheme>
          <cbc:ID>1000</cbc:ID>
          <cbc:Name>IGV</cbc:Name>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="PEN">1000.00</cbc:LineExtensionAmount>
    <cbc:PayableAmount currencyID="PEN">1180.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
</Invoice>`,
		},
		{
			type: "p",
			text: "Lectura: la factura F001-00000123 la emite el RUC 20123456789 en soles; la base imponible es 1,000.00, el impuesto con código 1000 (IGV) suma 180.00 y el total a pagar es 1,180.00. Si quieres comprobar ese 18 %, usa [calcular IGV](/herramientas/calcular-igv); y si dudas de si un precio ya incluye el impuesto, revisa [IGV incluido vs. más IGV](/guias/diferencia-entre-igv-incluido-y-mas-igv).",
		},
		{ type: "h2", id: "codigos-de-documento", text: "Códigos que verás con frecuencia" },
		{ type: "h3", text: "Tipo de documento (`cbc:InvoiceTypeCode`)" },
		{
			type: "table",
			caption: "Códigos de tipo de documento",
			headers: ["Código", "Documento"],
			rows: [
				["01", "Factura"],
				["03", "Boleta de venta"],
				["07", "Nota de crédito"],
				["08", "Nota de débito"],
				["09", "Guía de remisión remitente (GRE)"],
				["31", "Guía de remisión transportista (GRE)"],
			],
		},
		{
			type: "p",
			text: "Nota: en el XML, las notas de crédito y débito usan raíces distintas (`CreditNote` y `DebitNote`) y las guías tienen su propio esquema (`DespatchAdvice`); por eso el código no siempre aparece en `InvoiceTypeCode`. Se deduce del nombre del archivo y de la raíz del documento.",
		},
		{ type: "h3", text: "Impuestos (`cac:TaxScheme/cbc:ID`)" },
		{
			type: "table",
			caption: "Códigos de tributo más comunes",
			headers: ["Código", "Tributo o tratamiento"],
			rows: [
				["1000", "IGV"],
				["2000", "ISC"],
				["7152", "ICBPER (bolsas de plástico)"],
				["9995", "Exportación"],
				["9996", "Gratuito"],
				["9997", "Exonerado"],
				["9998", "Inafecto"],
				["9999", "Otros tributos"],
			],
		},
		{ type: "h2", id: "detraccion-y-notas", text: "Detracción y notas de crédito en el XML" },
		{
			type: "p",
			text: "Cuando la operación está sujeta a detracción, el XML incluye un bloque `cac:PaymentTerms` cuyo `cbc:ID` vale `Detraccion`, junto con el porcentaje y el monto a depositar, y los datos de la cuenta en el Banco de la Nación dentro de la información del comprobante. Si ves ese bloque, parte del pago irá a la cuenta de detracciones. Para estimar el monto, usa [calcular detracción](/herramientas/calcular-detraccion).",
		},
		{
			type: "p",
			text: "Las notas de crédito corrigen o anulan parcial o totalmente un comprobante. Dentro del XML, busca `cac:BillingReference`, que referencia la serie y número del documento original, y `cac:DiscrepancyResponse`, que indica el motivo mediante un código de catálogo (por ejemplo, anulación de la operación o devolución).",
		},
		{
			type: "callout",
			title: "Importante",
			text: "Esta guía es referencial y Yupay no es un sitio oficial de SUNAT. Para validar la autenticidad o el estado de un comprobante, consulta siempre los canales oficiales de SUNAT o tu OSE/PSE.",
		},
		{ type: "h2", id: "errores-comunes", text: "Errores comunes al abrir un XML" },
		{
			type: "ul",
			items: [
				"**Codificación incorrecta:** si ves símbolos raros en lugar de tildes o la ñ, abre el archivo como UTF-8 (o ISO-8859-1, según la declaración `encoding` de la primera línea).",
				"**DOCTYPE no permitido:** algunas herramientas rechazan XML con declaración `DOCTYPE` por seguridad (ataques de entidades externas). Un comprobante legítimo normalmente no lo trae; si aparece, sospecha del archivo.",
				"**ZIP o CDR en lugar del XML:** SUNAT responde con un CDR (constancia de recepción), también en XML y dentro de un ZIP. No es la factura: sus etiquetas son de `ApplicationResponse`. Descomprime y distingue ambos archivos.",
				"**Archivos muy grandes:** un XML de más de 5 MB suele deberse a muchas líneas de detalle o adjuntos embebidos; muchas herramientas en línea limitan el tamaño, así que conviene dividirlo o usar un editor robusto.",
				"**Confundir la firma con los datos:** el bloque `ds:Signature` es larguísimo, pero no contiene montos legibles; puedes saltarlo.",
			],
		},
		{ type: "h2", id: "siguientes-pasos", text: "Siguientes pasos" },
		{
			type: "p",
			text: "Si recibes decenas de comprobantes al mes, leerlos uno por uno no es práctico. Convertirlos a una hoja de cálculo con [convertir XML de SUNAT a Excel](/herramientas/xml-a-excel) te permite filtrar por proveedor, sumar IGV y conciliar contra tu registro de compras.",
		},
	],
	relatedTools: [
		{
			href: "/herramientas/xml-a-excel",
			label: "XML de SUNAT a Excel",
			description: "Convierte uno o varios XML UBL en una tabla de Excel.",
		},
		{
			href: "/herramientas/calcular-igv",
			label: "Calculadora de IGV",
			description: "Obtén base, IGV y total desde cualquier monto.",
		},
		{
			href: "/herramientas/calcular-detraccion",
			label: "Calculadora de detracción",
			description: "Estima el monto de detracción de una operación.",
		},
	],
	faqs: [
		{
			question: "¿Cuál es la diferencia entre el XML y el PDF de una factura electrónica?",
			answer:
				"El XML es el comprobante electrónico con validez y contiene la firma digital; el PDF es solo una representación impresa para lectura humana. Si hay diferencias, prevalece el XML.",
		},
		{
			question: "¿Cómo sé si un XML es la factura o la respuesta de SUNAT?",
			answer:
				"Mira la etiqueta raíz. La factura empieza con `Invoice`; la constancia de recepción (CDR) empieza con `ApplicationResponse` y suele venir dentro de un ZIP con prefijo R.",
		},
		{
			question: "¿Dónde veo el IGV dentro del XML?",
			answer:
				"En `cac:TaxTotal`, dentro de `cac:TaxSubtotal`, donde el esquema de tributo con ID 1000 corresponde al IGV. Allí aparecen la base imponible y el monto del impuesto.",
		},
	],
};
