import type { Guide } from "./types";

export const guide: Guide = {
	slug: "que-son-las-detracciones-sunat-guia-basica",
	title: "Qué son las detracciones (SPOT) de SUNAT: guía práctica para pymes y freelancers",
	metaTitle: "Qué son las detracciones SUNAT (SPOT): guía práctica",
	description:
		"Aprende qué es la detracción SPOT de SUNAT, quién la paga, cómo se calcula con ejemplos, qué tasas aplican y cómo aparece en la factura electrónica.",
	category: "Detracciones",
	datePublished: "2026-12-18",
	dateModified: "2026-12-18",
	readingMinutes: 5,
	intro:
		"Si emites o recibes facturas en Perú, tarde o temprano te encontrarás con la detracción. Esta guía explica qué es el SPOT, quién deposita y quién recibe, sobre qué monto se calcula, cómo verla en la factura y cuáles son los errores más frecuentes, con ejemplos numéricos que puedes replicar.",
	blocks: [
		{ type: "h2", id: "que-es-el-spot", text: "Qué es el SPOT o detracción" },
		{
			type: "p",
			text: "El Sistema de Pago de Obligaciones Tributarias (SPOT) es un mecanismo de SUNAT por el cual, en ciertas operaciones, el comprador no paga el total al proveedor. Una parte se **deposita en la cuenta de detracciones del proveedor** en el Banco de la Nación y el resto se paga de forma normal. El objetivo es asegurar fondos para el pago de las deudas tributarias del proveedor.",
		},
		{
			type: "p",
			text: "Esa cuenta es exclusiva para ese fin: el proveedor usa los fondos para pagar tributos (por ejemplo, IGV o renta). Si los montos no se utilizan, existen procedimientos para solicitar su **libre disposición**, sujetos a las condiciones que SUNAT establezca.",
		},
		{ type: "h2", id: "quien-detrae-y-quien-recibe", text: "Quién detrae y quién recibe" },
		{
			type: "ul",
			items: [
				"**Comprador (o usuario del servicio):** deposita el porcentaje de la detracción en la cuenta del proveedor y paga el saldo restante.",
				"**Proveedor (quien emite la factura):** recibe el depósito en su cuenta del Banco de la Nación y lo destina a sus obligaciones tributarias.",
			],
		},
		{
			type: "p",
			text: "Como proveedor, debes tener tu cuenta de detracciones y consignar sus datos en la factura. Como comprador, necesitas esos datos para efectuar el depósito correctamente.",
		},
		{ type: "h2", id: "sobre-que-monto-se-calcula", text: "Sobre qué monto se calcula" },
		{
			type: "p",
			text: "La detracción se calcula sobre el **importe total de la operación, incluido el IGV**, y no sobre la base imponible. Es uno de los errores más comunes. Si necesitas separar base e impuesto antes de calcular, puedes apoyarte en la herramienta para [calcular IGV](/herramientas/calcular-igv).",
		},
		{ type: "h2", id: "tasas-y-minimos", text: "Ejemplos de conceptos, tasas y mínimos" },
		{
			type: "p",
			text: "Cada operación sujeta al SPOT tiene una tasa y un monto mínimo según el Anexo correspondiente. La tabla muestra los conceptos del catálogo de Yupay; no es un listado completo de SUNAT.",
		},
		{
			type: "table",
			caption: "Conceptos de detracción incluidos en el catálogo de Yupay",
			headers: ["Concepto", "Tasa", "Mínimo (S/)"],
			rows: [
				["Demás servicios gravados con el IGV (servicios generales)", "12%", "700"],
				["Intermediación laboral y tercerización", "12%", "700"],
				["Mantenimiento y reparación de bienes muebles", "12%", "700"],
				["Arrendamiento de bienes muebles", "10%", "700"],
				["Arrendamiento de bienes inmuebles", "5%", "700"],
				["Transporte de bienes por vía terrestre", "4%", "400"],
				["Movimiento de carga", "4%", "400"],
			],
		},
		{
			type: "p",
			text: "En el catálogo, la detracción corresponde cuando el total supera el mínimo; si es igual o menor, no se detrae. Para simular cualquier concepto usa la [calculadora de detracción](/herramientas/calcular-detraccion).",
		},
		{ type: "h2", id: "ejemplo-resuelto", text: "Ejemplo resuelto: servicio general" },
		{
			type: "p",
			text: "Un freelancer presta un servicio gravado por una base de S/ 3,000. El IGV es 18%.",
		},
		{
			type: "ol",
			items: [
				"IGV: 3,000 × 18% = **S/ 540.00**.",
				"Importe total: 3,000 + 540 = **S/ 3,540.00**.",
				"Como 3,540 supera el mínimo de S/ 700, aplica detracción de 12%: 3,540 × 12% = **S/ 424.80**.",
				"Neto a pagar al proveedor: 3,540 − 424.80 = **S/ 3,115.20**.",
			],
		},
		{
			type: "p",
			text: "El comprador deposita S/ 424.80 en la cuenta de detracciones del proveedor y transfiere S/ 3,115.20 a su cuenta habitual. Ten presente que el sistema o el banco pueden operar con redondeo según las reglas vigentes, por lo que conviene verificar el monto exacto antes de depositar.",
		},
		{ type: "h3", text: "Ejemplo bajo el mínimo" },
		{
			type: "p",
			text: "Si el mismo tipo de servicio tiene un total de **S/ 650** (con IGV incluido), no supera el mínimo de S/ 700 y **no se detrae**: el comprador paga los S/ 650 completos al proveedor.",
		},
		{ type: "h2", id: "como-aparece-en-la-factura", text: "Cómo aparece en la factura electrónica" },
		{
			type: "p",
			text: "Las facturas sujetas al SPOT llevan la leyenda **\"Operación sujeta al SPOT\"** (o equivalente) y datos específicos de la detracción. En el XML UBL se reflejan así:",
		},
		{
			type: "ul",
			items: [
				"`cac:PaymentTerms` con `ID` igual a `Detraccion`, que indica el porcentaje y el monto detraído.",
				"`cac:PaymentMeans` con los datos de la cuenta de detracciones del proveedor.",
			],
		},
		{
			type: "p",
			text: "Si quieres revisar estos nodos, consulta la guía [cómo leer el XML de una factura electrónica](/guias/como-leer-xml-factura-electronica-sunat) o usa el conversor de [XML a Excel](/herramientas/xml-a-excel) para ver varios comprobantes en una hoja.",
		},
		{ type: "h2", id: "pasos-practicos", text: "Pasos prácticos" },
		{ type: "h3", text: "Si eres comprador" },
		{
			type: "ol",
			items: [
				"Revisa en la factura si indica operación sujeta al SPOT, la tasa y el monto.",
				"Verifica que el concepto y la tasa correspondan a la operación.",
				"Deposita la detracción en la cuenta del proveedor en el Banco de la Nación, dentro de los plazos vigentes.",
				"Paga el saldo al proveedor y conserva el comprobante del depósito.",
			],
		},
		{ type: "h3", text: "Si eres proveedor" },
		{
			type: "ol",
			items: [
				"Identifica si tu operación está en el Anexo y supera el mínimo.",
				"Consigna en la factura la leyenda, el porcentaje, el monto y tu cuenta de detracciones.",
				"Verifica que el comprador haya depositado.",
				"Usa los fondos para pagar tributos y, si corresponde, evalúa solicitar libre disposición.",
			],
		},
		{ type: "h2", id: "errores-comunes", text: "Errores comunes y consecuencias" },
		{
			type: "ul",
			items: [
				"**Calcular sobre la base imponible** en lugar del total con IGV.",
				"**No detraer** cuando la operación supera el mínimo.",
				"**Depositar fuera de plazo** o en una cuenta equivocada.",
				"**Aplicar una tasa errónea** por clasificar mal el servicio.",
			],
		},
		{
			type: "p",
			text: "Estos errores pueden traer consecuencias tributarias para las partes, como contingencias en la fiscalización o pérdida de beneficios asociados al crédito fiscal o al gasto, según la normativa. Las sanciones y los plazos concretos dependen de las normas vigentes, por lo que debes confirmarlos con SUNAT o con tu contador.",
		},
		{ type: "h2", id: "detraccion-retencion-percepcion", text: "Diferencia con retención y percepción" },
		{
			type: "ul",
			items: [
				"**Detracción:** el comprador deposita parte del pago en la cuenta del proveedor, que solo puede usarla para fines tributarios.",
				"**Retención del IGV:** un agente designado retiene una parte del IGV al pagar y la entrega a SUNAT.",
				"**Percepción del IGV:** el vendedor cobra un adelanto adicional al comprador, que luego se usa como crédito.",
			],
		},
		{
			type: "callout",
			title: "Información referencial",
			text: "Este contenido es solo orientativo. Las tasas, montos mínimos y plazos cambian por normativa: verifica siempre el Anexo vigente en SUNAT y consulta a un contador colegiado antes de tomar decisiones.",
		},
	],
	relatedTools: [
		{
			href: "/herramientas/calcular-detraccion",
			label: "Calculadora de detracción",
			description: "Calcula el monto a depositar y el neto a pagar según el concepto.",
		},
		{
			href: "/herramientas/calcular-igv",
			label: "Calcular IGV",
			description: "Separa base imponible, IGV y total de tus comprobantes.",
		},
		{
			href: "/herramientas/xml-a-excel",
			label: "Convertir XML a Excel",
			description: "Revisa facturas electrónicas y sus datos de detracción en una hoja de cálculo.",
		},
	],
	faqs: [
		{
			question: "¿La detracción se calcula sobre la base o sobre el total?",
			answer:
				"Se calcula sobre el importe total de la operación, incluido el IGV. Por ejemplo, con un total de S/ 3,540 y tasa de 12%, la detracción es S/ 424.80.",
		},
		{
			question: "¿Qué pasa si el total no supera el mínimo?",
			answer:
				"Si el total no supera el monto mínimo del concepto (por ejemplo, S/ 700 en servicios generales), no corresponde detraer y se paga el importe completo al proveedor.",
		},
		{
			question: "¿Puedo usar el dinero de mi cuenta de detracciones libremente?",
			answer:
				"Los fondos se destinan al pago de tributos. Si no los usas, puedes solicitar su libre disposición cumpliendo las condiciones y procedimientos vigentes de SUNAT.",
		},
	],
};
