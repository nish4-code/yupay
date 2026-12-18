import type { FaqItem } from "@/components/SeoFaqSchema";

export interface ToolGuideContent {
	whatIs: { title: string; paragraphs: string[] };
	steps: { title: string; text: string }[];
	example: {
		title: string;
		scenario: string;
		rows: { step: string; operation: string; result: string }[];
		conclusion: string;
	};
	technical: {
		title: string;
		paragraphs: string[];
		table: { caption: string; headers: string[]; rows: string[][] };
	};
	faqs: FaqItem[];
	relatedGuides: { href: string; title: string; description: string }[];
}

const GUIDE_XML = {
	href: "/guias/como-leer-xml-factura-electronica-sunat",
	title: "Cómo leer un XML de factura electrónica de SUNAT",
	description: "Entiende las etiquetas de un archivo UBL 2.1 sin ser programador.",
};
const GUIDE_IGV = {
	href: "/guias/diferencia-entre-igv-incluido-y-mas-igv",
	title: "IGV incluido vs. más IGV",
	description: "Cuándo usar cada precio, con fórmulas y ejemplos para Excel.",
};
const GUIDE_DETRACCION = {
	href: "/guias/que-son-las-detracciones-sunat-guia-basica",
	title: "Qué son las detracciones de SUNAT",
	description: "Guía práctica del SPOT para pymes y freelancers en Perú.",
};

export const XML_TO_EXCEL_GUIDE: ToolGuideContent = {
	whatIs: {
		title: "¿Qué es y para qué sirve el conversor de XML a Excel?",
		paragraphs: [
			"Cada factura, boleta o nota electrónica que emites o recibes en Perú se genera como un archivo **XML en formato UBL 2.1**, el estándar que SUNAT exige para los comprobantes de pago electrónicos. El XML es ideal para que los sistemas intercambien datos, pero es incómodo para una persona: hay que abrir un archivo por comprobante y buscar entre decenas de etiquetas para encontrar el RUC, la serie o el importe.",
			"Este conversor lee esos archivos directamente en tu navegador y reúne lo importante en una sola tabla: fecha de emisión, tipo de documento, serie y número, RUC y razón social del emisor, moneda, base imponible, IGV, total y, cuando existen, operaciones exoneradas, inafectas, detracción y retención. Con eso puedes descargar un Excel ordenado para tu registro de compras, una conciliación o una revisión previa a la declaración mensual.",
			"Es útil para contadores que reciben lotes de comprobantes de varios clientes, para áreas administrativas que necesitan cuadrar compras del mes y para freelancers que quieren revisar sus ventas sin digitar nada a mano. Todo ocurre localmente: tus archivos no se suben a ningún servidor.",
		],
	},
	steps: [
		{
			title: "Reúne tus archivos XML",
			text: "Descárgalos desde tu sistema de facturación o desde el portal SOL. Usa el XML del comprobante, no el PDF ni el archivo CDR de respuesta.",
		},
		{
			title: "Arrastra o selecciona varios a la vez",
			text: "Suelta los archivos en el recuadro o usa “Elegir archivos XML”. Puedes subir un lote completo; cada archivo puede pesar hasta 5 MB.",
		},
		{
			title: "Revisa el resumen y los avisos",
			text: "Verás los totales del lote en soles y la tabla de comprobantes. Si un archivo no se pudo leer, se indica cuál y por qué, sin detener el resto.",
		},
		{
			title: "Descarga el Excel o guarda el lote",
			text: "Pulsa “Descargar Excel (.xlsx)” para obtener la hoja de comprobantes y la hoja de resumen. Si prefieres, guarda el lote en este navegador para verlo después en el [Dashboard](/dashboard).",
		},
	],
	example: {
		title: "Ejemplo práctico: de un XML a una fila de Excel",
		scenario:
			"Recibes la factura **F001-00000123** de un proveedor con RUC 20123456789, emitida el 2026-03-14 en soles, por un servicio de S/ 1,000.00 más IGV. Estos son los datos que el conversor toma del XML:",
		rows: [
			{ step: "Tipo y serie-número", operation: "cbc:InvoiceTypeCode = 01 · cbc:ID", result: "Factura F001-00000123" },
			{ step: "Fecha de emisión", operation: "cbc:IssueDate", result: "2026-03-14" },
			{ step: "Emisor", operation: "PartyIdentification/ID · RegistrationName", result: "20123456789 · Servicios Andinos SAC" },
			{ step: "Base imponible", operation: "TaxSubtotal (IGV) / TaxableAmount", result: "S/ 1,000.00" },
			{ step: "IGV (18 %)", operation: "TaxSubtotal (IGV) / TaxAmount", result: "S/ 180.00" },
			{ step: "Total", operation: "LegalMonetaryTotal/PayableAmount", result: "S/ 1,180.00" },
		],
		conclusion:
			"En el Excel aparece **una fila** con esos valores en columnas separadas, lista para filtrar, sumar o pegar en tu registro de compras. Si el mismo lote incluyera una nota de crédito, se mostraría con importes negativos para que los totales netos cuadren.",
	},
	technical: {
		title: "Qué etiquetas UBL 2.1 lee el conversor",
		paragraphs: [
			"UBL (Universal Business Language) 2.1 organiza el comprobante en dos familias de etiquetas: `cbc:` para datos básicos (identificadores, fechas, importes) y `cac:` para estructuras que agrupan varios datos (partes, impuestos, totales). Yupay ignora los prefijos y lee por nombre, por lo que funciona aunque tu sistema los escriba distinto.",
			"El documento raíz define el tipo: `Invoice` para facturas y boletas (diferenciadas por `InvoiceTypeCode`: 01 o 03), `CreditNote` para notas de crédito (07), `DebitNote` para notas de débito (08) y `DespatchAdvice` para guías de remisión electrónicas (09 remitente y 31 transportista, que no tienen importes). Por seguridad se rechazan archivos con declaraciones DOCTYPE o ENTITY.",
		],
		table: {
			caption: "Etiquetas UBL 2.1 que lee el conversor de XML a Excel",
			headers: ["Etiqueta", "Dato que se obtiene", "Observación"],
			rows: [
				["cbc:ID", "Serie y número", "Se separa en serie (F001) y número (00000123)."],
				["cbc:IssueDate", "Fecha de emisión", "Formato AAAA-MM-DD."],
				["cbc:InvoiceTypeCode", "Tipo de comprobante", "01 factura, 03 boleta."],
				["cbc:DocumentCurrencyCode", "Moneda", "PEN, USD, etc. Si falta, se asume PEN."],
				["cac:AccountingSupplierParty", "RUC y razón social del emisor", "PartyIdentification/ID y PartyLegalEntity/RegistrationName."],
				["cac:TaxTotal / cac:TaxSubtotal", "Base, IGV y otros tributos", "TaxScheme 1000 = IGV; 9997 exonerado; 9998 inafecto; 9995 exportación; 9996 gratuito; 2000 ISC; 7152 ICBPER."],
				["cac:LegalMonetaryTotal", "Importe total", "PayableAmount; en notas de débito, RequestedMonetaryTotal."],
				["cac:PaymentTerms", "Detracción y retención", "ID “Detraccion” con PaymentPercent y Amount."],
				["cac:PaymentExchangeRate", "Tipo de cambio", "Para convertir importes en moneda extranjera a soles."],
			],
		},
	},
	faqs: [
		{
			question: "¿Mis XML se suben a algún servidor?",
			answer:
				"No. Yupay lee y procesa los archivos XML dentro de tu navegador con JavaScript del lado del cliente. Tus comprobantes no se envían a ningún servidor de Yupay ni de terceros.",
		},
		{
			question: "¿Qué tipos de comprobantes puedo convertir?",
			answer:
				"Facturas (01), boletas de venta (03), notas de crédito (07), notas de débito (08) y guías de remisión electrónicas remitente (09) y transportista (31), todos en formato UBL 2.1. Las notas de crédito se restan en los totales y las guías se listan sin importes.",
		},
		{
			question: "¿Qué columnas trae el Excel que descargo?",
			answer:
				"Fecha, tipo, serie, número, RUC y razón social del emisor, moneda, base imponible, IGV, total y total en soles, además de columnas para exonerado, inafecto, exportación, gratuito, ISC, ICBPER, detracción y retención. Se incluye una hoja de resumen con los totales del lote.",
		},
		{
			question: "¿Qué pasa si un archivo no se puede leer?",
			answer:
				"El conversor sigue con los demás y te muestra una lista con el nombre del archivo y el motivo: XML mal formado, tipo de documento no admitido, falta de serie, fecha o importe, o tamaño mayor a 5 MB. Corrige o excluye ese archivo y vuelve a cargarlo.",
		},
		{
			question: "¿Cómo se convierten los comprobantes en dólares?",
			answer:
				"Los importes se muestran en la moneda original de cada comprobante. Para el resumen en soles se usa el tipo de cambio que trae el XML; si no aparece, se toma 1:1 y se muestra un aviso para que lo revises.",
		},
		{
			question: "¿Puedo guardar el lote para revisarlo después?",
			answer:
				"Sí. Al elegir “Abrir en Dashboard”, el lote se guarda en el almacenamiento local de este navegador (no en un servidor). Puedes borrarlo cuando quieras desde Historial. Si cambias de equipo o limpias los datos del sitio, ya no estará disponible.",
		},
	],
	relatedGuides: [GUIDE_XML, GUIDE_IGV],
};

export const IGV_GUIDE: ToolGuideContent = {
	whatIs: {
		title: "¿Qué es y para qué sirve la calculadora de IGV?",
		paragraphs: [
			"El **Impuesto General a las Ventas (IGV)** grava la venta de bienes, la prestación de servicios y otras operaciones en Perú. La tasa general es de **18 %**: 16 % corresponde al IGV propiamente dicho y 2 % al Impuesto de Promoción Municipal. En una factura, el IGV se muestra separado de la base imponible.",
			"En el día a día aparecen dos situaciones opuestas. A veces tienes el valor de venta y necesitas saber cuánto IGV sumar (“más IGV”). Otras veces tienes el precio final y necesitas separar cuánto es base y cuánto es impuesto (“IGV incluido”). Confundir ambas lleva al error más común: calcular el 18 % sobre un total que ya incluye IGV.",
			"Esta calculadora resuelve las dos direcciones al instante y siempre redondea a dos decimales para que base + IGV sea igual al total. Sirve para cotizar, revisar una factura, preparar una proforma o validar los importes de un registro de ventas.",
		],
	},
	steps: [
		{
			title: "Elige el modo de cálculo",
			text: "“Agregar IGV” si tu monto es la base imponible; “Desglosar IGV” si tu monto ya incluye el 18 %.",
		},
		{
			title: "Escribe el monto",
			text: "Ingresa el importe en soles, con o sin decimales. El resultado se actualiza mientras escribes; no hace falta pulsar nada.",
		},
		{
			title: "Revisa base, IGV y total",
			text: "Verás los tres importes por separado. Comprueba que la base más el IGV coincide con el total.",
		},
		{
			title: "Copia el resultado",
			text: "Usa el botón de copiar para llevar el desglose a tu correo, cotización o Excel. Nada de lo que escribes se guarda.",
		},
	],
	example: {
		title: "Ejemplo resuelto: agregar y desglosar el IGV",
		scenario:
			"Una agencia cotiza un servicio de diseño por **S/ 1,250.50 más IGV** y, por otro lado, recibe una boleta por **S/ 2,360.00 con IGV incluido**. Veamos ambos cálculos paso a paso.",
		rows: [
			{ step: "A1. Base imponible", operation: "Valor de venta cotizado", result: "S/ 1,250.50" },
			{ step: "A2. IGV", operation: "1,250.50 × 0.18", result: "S/ 225.09" },
			{ step: "A3. Total a cobrar", operation: "1,250.50 + 225.09", result: "S/ 1,475.59" },
			{ step: "B1. Total con IGV", operation: "Importe de la boleta", result: "S/ 2,360.00" },
			{ step: "B2. Base imponible", operation: "2,360.00 ÷ 1.18", result: "S/ 2,000.00" },
			{ step: "B3. IGV", operation: "2,360.00 − 2,000.00", result: "S/ 360.00" },
		],
		conclusion:
			"En el caso A el cliente paga **S/ 1,475.59**, de los cuales S/ 225.09 son IGV. En el caso B el IGV incluido es **S/ 360.00** sobre una base de S/ 2,000.00. Nota que el IGV de B no es 2,360 × 0.18 (S/ 424.80): ese cálculo sería incorrecto porque el total ya contiene el impuesto.",
	},
	technical: {
		title: "Fórmulas y normativa del IGV",
		paragraphs: [
			"La Ley del Impuesto General a las Ventas e Impuesto Selectivo al Consumo establece la tasa de 16 % de IGV más 2 % de Impuesto de Promoción Municipal, lo que da el 18 % que se aplica en la mayoría de operaciones. El IGV se calcula sobre el **valor de venta** (la base imponible), y el **precio de venta** es el valor más el impuesto.",
			"No todas las operaciones llevan IGV: las exoneradas y las inafectas se registran sin impuesto, y las exportaciones tienen un tratamiento propio. Además, existen regímenes aplicables a ciertos contribuyentes, por lo que esta calculadora cubre solo la tasa general del 18 %. Verifica siempre tu caso con la normativa vigente o con tu contador.",
		],
		table: {
			caption: "Fórmulas para calcular el IGV al 18 %",
			headers: ["Si tienes…", "Base imponible", "IGV", "Total"],
			rows: [
				["La base (más IGV)", "Base", "Base × 0.18", "Base × 1.18"],
				["El total (IGV incluido)", "Total ÷ 1.18", "Total − Base", "Total"],
				["Solo el IGV", "IGV ÷ 0.18", "IGV", "IGV ÷ 0.18 × 1.18"],
				["Ejemplo con S/ 590.00 de total", "S/ 500.00", "S/ 90.00", "S/ 590.00"],
			],
		},
	},
	faqs: [
		{
			question: "¿Cuál es la tasa del IGV en Perú?",
			answer:
				"La tasa general es 18 %: 16 % de IGV más 2 % del Impuesto de Promoción Municipal. Esta calculadora usa esa tasa. Algunas operaciones están exoneradas o inafectas y no llevan IGV.",
		},
		{
			question: "¿Cómo calculo el IGV si el precio ya lo incluye?",
			answer:
				"Divide el total entre 1.18 para obtener la base imponible y resta esa base al total para obtener el IGV. Por ejemplo, con S/ 118.00: base 100.00 e IGV 18.00. No multipliques el total por 0.18, porque obtendrías un IGV mayor al real.",
		},
		{
			question: "¿Cómo agrego el IGV a un monto sin impuesto?",
			answer:
				"Multiplica la base imponible por 0.18 para hallar el IGV y súmalo a la base. Con S/ 1,000.00 el IGV es S/ 180.00 y el total, S/ 1,180.00. También puedes multiplicar la base por 1.18 para obtener directamente el total.",
		},
		{
			question: "¿Por qué base + IGV a veces difiere en un centavo del total?",
			answer:
				"Por el redondeo a dos decimales. Esta calculadora redondea la base y calcula el IGV como la diferencia con el total, de modo que base + IGV siempre coincida con el total. En facturas con muchos ítems, el emisor puede redondear por línea y ver pequeñas variaciones.",
		},
		{
			question: "¿Se guardan los montos que escribo?",
			answer:
				"No. El cálculo se hace en tu navegador y los montos no se envían ni se guardan en ningún servidor. Al cerrar o recargar la página, los campos vuelven a su valor inicial.",
		},
		{
			question: "¿Sirve para exportaciones u operaciones exoneradas?",
			answer:
				"No. La calculadora aplica la tasa general del 18 %. Las exportaciones, operaciones exoneradas o inafectas tienen un tratamiento distinto. Consulta la normativa vigente o a un contador público colegiado para esos casos.",
		},
	],
	relatedGuides: [GUIDE_IGV, GUIDE_XML],
};

export const DETRACCION_GUIDE: ToolGuideContent = {
	whatIs: {
		title: "¿Qué es y para qué sirve la calculadora de detracciones?",
		paragraphs: [
			"La **detracción** forma parte del Sistema de Pago de Obligaciones Tributarias (SPOT). Consiste en que el comprador de ciertos bienes o servicios separa un porcentaje del importe total de la operación y lo deposita en la **cuenta de detracciones** del proveedor en el Banco de la Nación. El proveedor usa esos fondos para pagar sus tributos y, al comprador, solo le corresponde pagar el neto.",
			"Para calcularla necesitas saber tres cosas: el importe total de la operación (con IGV), el tipo de bien o servicio —que determina el porcentaje— y si ese importe supera el monto mínimo a partir del cual aplica. Equivocarse en cualquiera de ellos produce depósitos incorrectos que luego cuesta regularizar.",
			"La calculadora te devuelve en segundos cuánto depositar al proveedor, cuánto pagarle directamente y si la operación está bajo el mínimo. Es una ayuda práctica para contadores, áreas de tesorería, pymes y freelancers que emiten o reciben facturas por servicios.",
		],
	},
	steps: [
		{
			title: "Elige el bien o servicio",
			text: "Selecciona el concepto que corresponde a tu operación: servicios generales, arrendamientos, transporte de bienes, etc. Cada uno tiene su tasa.",
		},
		{
			title: "Ingresa el total con IGV",
			text: "Escribe el importe final de la factura. La detracción se calcula sobre el total, no sobre la base imponible.",
		},
		{
			title: "Revisa el monto a depositar",
			text: "Verás la tasa aplicada, la detracción y si el importe supera el mínimo. Si no lo supera, la calculadora indica que no corresponde detraer.",
		},
		{
			title: "Confirma el neto a pagar",
			text: "El neto es el total menos la detracción. Es lo que pagas directamente al proveedor; la detracción va a su cuenta del Banco de la Nación.",
		},
	],
	example: {
		title: "Ejemplo resuelto: servicio con detracción del 12 %",
		scenario:
			"Una pyme contrata un servicio de consultoría por **S/ 3,000.00 más IGV**. La factura es por S/ 3,540.00 y corresponde a “demás servicios gravados con el IGV”, con tasa de 12 % y mínimo de S/ 700.",
		rows: [
			{ step: "1. Base imponible", operation: "Valor del servicio", result: "S/ 3,000.00" },
			{ step: "2. IGV 18 %", operation: "3,000.00 × 0.18", result: "S/ 540.00" },
			{ step: "3. Total de la factura", operation: "3,000.00 + 540.00", result: "S/ 3,540.00" },
			{ step: "4. ¿Supera el mínimo?", operation: "3,540.00 > 700.00", result: "Sí, aplica" },
			{ step: "5. Detracción 12 %", operation: "3,540.00 × 0.12", result: "S/ 424.80" },
			{ step: "6. Neto al proveedor", operation: "3,540.00 − 424.80", result: "S/ 3,115.20" },
		],
		conclusion:
			"El comprador deposita **S/ 424.80** en la cuenta de detracciones del proveedor y le paga **S/ 3,115.20**. Si el total hubiera sido S/ 650.00, no habría detracción por estar por debajo del mínimo de S/ 700. Al depositar, confirma la regla de redondeo vigente del SPOT, ya que el banco trabaja con importes en soles.",
	},
	technical: {
		title: "Cuándo aplica la detracción y qué tasas usa la calculadora",
		paragraphs: [
			"El SPOT se rige por el Decreto Legislativo N.º 940 y la Resolución de Superintendencia N.º 183-2004/SUNAT y sus modificatorias, que contienen los anexos con los bienes y servicios sujetos, sus tasas y los montos mínimos. Aplica cuando el importe de la operación supera el mínimo del anexo correspondiente.",
			"La calculadora incluye un catálogo **referencial** de los conceptos más habituales. Las tasas y montos de los anexos pueden cambiar, y hay bienes y servicios con tratamientos específicos que no están aquí. Antes de depositar, confirma el código SPOT y la tasa vigente en la normativa de SUNAT.",
		],
		table: {
			caption: "Conceptos y tasas de detracción incluidos en la calculadora",
			headers: ["Concepto", "Tasa", "Monto mínimo (importe mayor a)"],
			rows: [
				["Demás servicios gravados con el IGV", "12 %", "S/ 700"],
				["Intermediación laboral y tercerización", "12 %", "S/ 700"],
				["Mantenimiento y reparación de bienes muebles", "12 %", "S/ 700"],
				["Arrendamiento de bienes muebles", "10 %", "S/ 700"],
				["Arrendamiento de bienes inmuebles", "5 %", "S/ 700"],
				["Transporte de bienes por vía terrestre", "4 %", "S/ 400"],
				["Movimiento de carga", "4 %", "S/ 400"],
			],
		},
	},
	faqs: detraccionFaqs(),
	relatedGuides: [GUIDE_DETRACCION, GUIDE_IGV],
};

function detraccionFaqs(): FaqItem[] {
	return [
		{
			question: "¿Qué es una detracción?",
			answer:
				"Es un porcentaje del importe total de una operación (IGV incluido) que el comprador separa y deposita en la cuenta de detracciones del proveedor en el Banco de la Nación. El comprador paga al proveedor solo el neto. El proveedor usa esos fondos para pagar sus obligaciones tributarias.",
		},
		{
			question: "¿Sobre qué monto se calcula la detracción?",
			answer:
				"Sobre el importe total de la operación, incluido el IGV. No se calcula sobre la base imponible. Por ejemplo, por un servicio de S/ 2,360.00 (con IGV) la detracción del 12 % es S/ 283.20.",
		},
		{
			question: "¿Cuándo no corresponde detracción?",
			answer:
				"Para los conceptos incluidos en esta calculadora, la detracción aplica solo cuando el importe total supera el monto mínimo: S/ 700 en los demás servicios gravados, arrendamientos y mantenimiento, y S/ 400 en transporte de bienes por vía terrestre. Si el total es igual o menor al mínimo, no se detrae.",
		},
		{
			question: "¿Cuánto deposito y cuánto pago al proveedor?",
			answer:
				"El depósito a la cuenta de detracciones del proveedor es la detracción calculada (total × tasa). El neto a pagar directamente al proveedor es el total menos la detracción. Ambos importes se muestran en la calculadora.",
		},
		{
			question: "¿Qué porcentaje se aplica según el servicio?",
			answer:
				"Los servicios gravados con IGV en general, la intermediación laboral y el mantenimiento de bienes muebles aplican 12 %; el arrendamiento de bienes muebles, 10 %; el de inmuebles, 5 %; y el transporte terrestre de bienes, 4 %. La calculadora incluye esos conceptos como referencia.",
		},
		{
			question: "¿La calculadora sirve para declarar la detracción?",
			answer:
				"No. Yupay ofrece un cálculo referencial gratuito. Antes de depositar o declarar, confirma el código SPOT vigente y la tasa aplicable a tu operación en la normativa de SUNAT y en tu banco.",
		},
	];
}
