import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, LEGAL_UPDATED_AT } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
	title: "Términos y Condiciones",
	description:
		"Condiciones de uso de las herramientas gratuitas de Yupay: alcance del servicio, descargo de responsabilidad, carácter referencial de las calculadoras y propiedad intelectual.",
	path: "/terminos",
});

export default function TerminosPage() {
	return (
		<LegalPage
			breadcrumbLabel="Términos"
			icon={Scale}
			title="Términos y Condiciones de uso"
			description="Reglas claras para usar Yupay: qué ofrecemos, qué no ofrecemos y cuál es tu responsabilidad al usar los resultados."
			updatedAt={LEGAL_UPDATED_AT}
		>
			<LegalSection title="1. Aceptación de los términos">
				<p>
					Al acceder y usar Yupay (<strong>yupay.vesla.lat</strong>) aceptas estos Términos y
					Condiciones y nuestra <Link href="/privacidad">Política de Privacidad</Link>. Si no estás de
					acuerdo, te pedimos que no uses el sitio.
				</p>
			</LegalSection>

			<LegalSection title="2. Qué es Yupay">
				<p>
					Yupay ofrece herramientas gratuitas, sin registro, para el trabajo contable y de
					facturación electrónica en Perú:
				</p>
				<ul>
					<li><strong>XML a Excel:</strong> lee comprobantes electrónicos UBL 2.1 y los ordena en una hoja de cálculo.</li>
					<li><strong>Calculadora de IGV:</strong> agrega o desglosa el IGV con la tasa general del 18 %.</li>
					<li><strong>Calculadora de detracciones:</strong> estima el depósito y el neto a pagar según tipo de bien o servicio.</li>
					<li><strong>Dashboard:</strong> resumen local de los lotes que decidas guardar en tu navegador.</li>
				</ul>
				<p>
					El procesamiento se realiza en tu navegador. Los lotes guardados permanecen solo en tu
					dispositivo, como se explica en la política de privacidad.
				</p>
			</LegalSection>

			<LegalSection id="descargo" title="3. Descargo de responsabilidad: resultados referenciales">
				<p>
					<strong>Yupay no es un sistema oficial de SUNAT ni un software contable certificado.</strong>{" "}
					No estamos afiliados, avalados ni patrocinados por la SUNAT.
				</p>
				<ul>
					<li>Los cálculos de IGV y detracciones, así como las conversiones de XML, son <strong>referenciales</strong> y tienen fines informativos y de apoyo operativo.</li>
					<li>No constituyen asesoría contable, tributaria ni legal, y <strong>no reemplazan la asesoría de un contador público colegiado</strong>.</li>
					<li>Las tasas, montos mínimos, anexos y plazos tributarios cambian por normas. Antes de declarar, pagar o depositar, verifica la información vigente en los canales oficiales de SUNAT (SOL, Operaciones en Línea) y en la normativa aplicable.</li>
					<li>Los archivos XML pueden tener variaciones según el emisor o el sistema de facturación. Si un campo no se reconoce o falta, el resultado puede ser incompleto o incorrecto: revisa siempre el contenido antes de usarlo.</li>
				</ul>
				<p>
					Eres el único responsable de las decisiones que tomes y de las declaraciones, registros y pagos
					que realices con apoyo de los resultados de Yupay.
				</p>
			</LegalSection>

			<LegalSection title="4. Uso permitido">
				<p>Te comprometes a usar Yupay de forma lícita y a no:</p>
				<ul>
					<li>Intentar interferir con el funcionamiento del sitio, sobrecargarlo o vulnerar su seguridad.</li>
					<li>Usar herramientas automatizadas para extraer contenido de forma masiva sin autorización.</li>
					<li>Utilizar el servicio para actividades fraudulentas o contrarias a la normativa peruana.</li>
					<li>Generar clics o impresiones artificiales en los anuncios que se muestren en el sitio.</li>
				</ul>
			</LegalSection>

			<LegalSection title="5. Disponibilidad y cambios">
				<p>
					El servicio se ofrece “tal cual” y “según disponibilidad”. Podemos modificar, suspender o
					descontinuar herramientas o funciones, o actualizar los cálculos cuando cambie la normativa,
					sin previo aviso. Procuramos mantener la información al día, pero no garantizamos que esté
					libre de errores ni que el servicio sea ininterrumpido.
				</p>
			</LegalSection>

			<LegalSection title="6. Limitación de responsabilidad">
				<p>
					En la máxima medida permitida por la ley, Yupay y sus responsables no serán responsables por
					daños directos o indirectos, pérdida de datos, multas, intereses, sanciones tributarias o
					perjuicios económicos derivados del uso o la imposibilidad de uso del sitio. Como los datos
					guardados en el Dashboard dependen del almacenamiento local de tu navegador, te recomendamos
					descargar tus archivos Excel como respaldo.
				</p>
			</LegalSection>

			<LegalSection title="7. Publicidad y enlaces de terceros">
				<p>
					Las páginas públicas pueden mostrar anuncios, incluidos los de Google AdSense, que ayudan a
					mantener las herramientas gratuitas. No somos responsables del contenido de los anunciantes ni
					de los sitios de terceros a los que se pueda enlazar. Más detalles en la{" "}
					<Link href="/privacidad#cookies">sección de cookies y publicidad</Link>.
				</p>
			</LegalSection>

			<LegalSection title="8. Propiedad intelectual">
				<p>
					El diseño, los textos, las guías y el código de Yupay pertenecen a sus titulares y están
					protegidos por la normativa de propiedad intelectual. Puedes usar los resultados generados con
					tus propios comprobantes para tu trabajo contable. No está permitido copiar o republicar
					nuestro contenido editorial sin autorización. “SUNAT” y otras marcas mencionadas pertenecen a
					sus respectivos titulares y se citan solo con fines informativos.
				</p>
			</LegalSection>

			<LegalSection title="9. Legislación aplicable">
				<p>
					Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia se
					someterá a los jueces y tribunales competentes de Lima, salvo que la normativa de protección al
					consumidor establezca otra cosa.
				</p>
			</LegalSection>

			<LegalSection title="10. Contacto">
				<p>
					Si tienes dudas sobre estos términos, escríbenos a{" "}
					<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> o visita la página de{" "}
					<Link href="/contacto">contacto</Link>.
				</p>
			</LegalSection>
		</LegalPage>
	);
}
