import type { Guide } from "./types";

export const guide: Guide = {
	slug: "diferencia-entre-igv-incluido-y-mas-igv",
	title: "Diferencia entre precio con IGV incluido y precio + IGV",
	metaTitle: "IGV incluido vs más IGV: diferencias y fórmulas Excel",
	description:
		"Aprende la diferencia entre precio con IGV incluido y precio más IGV en Perú, cuándo usar cada uno y cómo calcularlo con fórmulas y ejemplos en Excel.",
	category: "IGV e impuestos",
	datePublished: "2026-12-18",
	dateModified: "2026-12-18",
	readingMinutes: 5,
	intro:
		"Cotizar «1,000 + IGV» no es lo mismo que cobrar «1,000 con IGV incluido». En esta guía verás qué significa cada expresión en Perú, cuándo conviene usarla, qué fórmulas aplicar en Excel y cuáles son los errores más frecuentes al calcular el impuesto.",
	blocks: [
		{ type: "h2", id: "que-es-el-igv", text: "Qué es el IGV en Perú" },
		{
			type: "p",
			text: "El Impuesto General a las Ventas (IGV) grava la venta de bienes y la prestación de servicios en el país. La tasa total es **18%**, compuesta por **16% de IGV** y **2% de Impuesto de Promoción Municipal (IPM)**. En la práctica, en facturas y boletas ambos se muestran juntos como «IGV 18%».",
		},
		{
			type: "p",
			text: "Para trabajar con él conviene distinguir dos conceptos: el **valor de venta** es el monto sin impuesto (la base imponible) y el **precio de venta** es el monto final que paga el cliente, es decir, el valor de venta más el IGV.",
		},
		{ type: "h2", id: "mas-igv-vs-incluido", text: "«Más IGV» frente a «IGV incluido»" },
		{
			type: "ul",
			items: [
				"**Precio + IGV:** la cifra indicada es la base. El impuesto se suma después: total = base × 1.18.",
				"**IGV incluido:** la cifra indicada ya es el total. Para obtener la base se divide: base = total ÷ 1.18, y el IGV es la diferencia.",
			],
		},
		{
			type: "table",
			caption: "Comparación entre ambas formas de expresar el precio",
			headers: ["Aspecto", "Precio + IGV", "IGV incluido"],
			rows: [
				["La cifra publicada es", "Valor de venta (base)", "Precio de venta (total)"],
				["Cálculo del total", "Base × 1.18", "Es la cifra misma"],
				["Cálculo de la base", "Es la cifra misma", "Total ÷ 1.18"],
				["Cálculo del IGV", "Base × 0.18", "Total − (Total ÷ 1.18)"],
				["Uso habitual", "Proformas, cotizaciones B2B", "Precios al público, boletas, B2C"],
			],
		},
		{ type: "h2", id: "cuando-usar-cada-uno", text: "Cuándo usar cada uno" },
		{
			type: "p",
			text: "Entre empresas (B2B) lo común es cotizar **más IGV**, porque el comprador suele usar el impuesto como crédito fiscal y compara costos sin él. En ventas al consumidor final (B2C), vitrinas, catálogos y boletas, el precio normalmente se publica **con IGV incluido**, para que el cliente sepa cuánto pagará realmente.",
		},
		{
			type: "p",
			text: "Lo importante es dejar clara la condición por escrito en la proforma, el contrato o la lista de precios. Una cifra sin aclaración genera discusiones: 1,000 con IGV incluido equivale a una base de 847.46, no de 1,000.",
		},
		{ type: "h2", id: "ejemplos", text: "Ejemplos con números verificados" },
		{
			type: "table",
			caption: "Cuatro casos de conversión entre base, IGV y total",
			headers: ["Dato de partida", "Base", "IGV (18%)", "Total"],
			rows: [
				["Base 1,000.00", "1,000.00", "180.00", "1,180.00"],
				["Total 2,360.00", "2,000.00", "360.00", "2,360.00"],
				["Base 1,250.50", "1,250.50", "225.09", "1,475.59"],
				["Total 590.00", "500.00", "90.00", "590.00"],
			],
		},
		{ type: "h2", id: "formulas-excel", text: "Fórmulas en Excel" },
		{
			type: "p",
			text: "Supón que la columna A contiene el monto de partida. Si tu Excel está en español con configuración regional de Perú, el separador de argumentos suele ser `;`; en otras configuraciones puede ser `,`. Usa el que tu Excel acepte.",
		},
		{
			type: "code",
			label: "Cuando el monto es la base (precio + IGV)",
			text: "IGV:    =A2*0.18\nTotal:  =A2*1.18",
		},
		{
			type: "code",
			label: "Cuando el monto es el total (IGV incluido)",
			text: "Base:   =A2/1.18\nIGV:    =A2-A2/1.18",
		},
		{
			type: "p",
			text: "Al redondear a dos decimales conviene una regla que garantice que **base + IGV = total**: redondea la base y calcula el IGV como resta, nunca por separado.",
		},
		{
			type: "code",
			label: "Regla: base = REDONDEAR(total/1.18;2), IGV = total − base",
			text: "Base:   =REDONDEAR(A2/1.18;2)\nIGV:    =A2-B2\n\nEjemplo con A2 = 1475.59:\nBase = 1250.50   IGV = 225.09   (suma 1475.59)",
		},
		{
			type: "p",
			text: "Si prefieres no hacerlo a mano, usa la [calculadora de IGV](/herramientas/calcular-igv), que resuelve ambos sentidos al instante.",
		},
		{ type: "h2", id: "errores-comunes", text: "Errores comunes" },
		{
			type: "ol",
			items: [
				"**Multiplicar el total por 0.18.** Si 1,180 ya incluye IGV, `1180*0.18` da 212.40, y es incorrecto: el IGV real es 180. Hay que dividir entre 1.18.",
				"**Redondear ítem por ítem y luego comparar con el total.** Redondear cada línea puede dar diferencias de centavos frente a redondear el total. Define un criterio y aplícalo siempre igual; lo importante es que el comprobante sea coherente.",
				"**Mezclar bases gravadas con exoneradas o inafectas.** Solo la parte gravada lleva IGV; separa cada tipo de operación en su propia columna antes de sumar.",
				"**No indicar la condición del precio.** «S/ 1,000» sin aclarar si incluye IGV es una fuente habitual de reclamos.",
			],
		},
		{
			type: "callout",
			title: "Operaciones exoneradas e inafectas",
			text: "Las operaciones **exoneradas** e **inafectas** no llevan IGV, por lo que no se les aplica ni 1.18 ni 0.18. Los cálculos de esta guía son **referenciales** y no reemplazan la revisión de un contador ni la normativa vigente de SUNAT.",
		},
		{ type: "h2", id: "igv-y-detraccion", text: "Por qué importa el total con IGV" },
		{
			type: "p",
			text: "Algunas obligaciones se calculan sobre el total del comprobante. Por ejemplo, la detracción se aplica sobre el importe **con IGV**: en un servicio de 1,180 con IGV, el porcentaje correspondiente se aplica sobre 1,180, no sobre 1,000. Puedes simularlo con la herramienta para [calcular detracción](/herramientas/calcular-detraccion).",
		},
		{
			type: "p",
			text: "Si recibes facturas electrónicas y quieres revisar base, IGV y total de muchas a la vez, [convierte XML a Excel](/herramientas/xml-a-excel) y aplica estas fórmulas para validar los importes. Para saber dónde está cada campo, revisa la guía [cómo leer el XML de una factura electrónica](/guias/como-leer-xml-factura-electronica-sunat).",
		},
	],
	relatedTools: [
		{
			href: "/herramientas/calcular-igv",
			label: "Calculadora de IGV",
			description: "Calcula base, IGV y total, con IGV incluido o más IGV.",
		},
		{
			href: "/herramientas/xml-a-excel",
			label: "Convertir XML a Excel",
			description: "Pasa tus facturas electrónicas XML a una hoja de cálculo.",
		},
		{
			href: "/herramientas/calcular-detraccion",
			label: "Calcular detracción",
			description: "Estima la detracción sobre el total con IGV.",
		},
	],
	faqs: [
		{
			question: "¿Cómo saco el IGV de un precio que ya lo incluye?",
			answer:
				"Divide el total entre 1.18 para obtener la base y réstala del total. Por ejemplo, 590 ÷ 1.18 = 500 de base, y el IGV es 590 − 500 = 90.",
		},
		{
			question: "¿Por qué no basta con multiplicar el total por 0.18?",
			answer:
				"Porque el 18% se aplica sobre la base, no sobre el total. Si el total ya incluye IGV, multiplicarlo por 0.18 sobrestima el impuesto; hay que dividir entre 1.18.",
		},
		{
			question: "¿Qué hago si base más IGV no suma el total por un centavo?",
			answer:
				"Redondea solo la base con REDONDEAR(total/1.18;2) y calcula el IGV como total menos base. Así la suma siempre coincide con el total.",
		},
	],
};
